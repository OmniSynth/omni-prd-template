/**
 * bun 原型服务
 *
 * 职责：
 *  1. 静态托管 —— pages/、assets/、根文件
 *  2. /api/pages —— 页面清单（来自 src/pages.config.ts）
 *  3. /api/globals —— 全局变量读写（调试面板用）
 *
 * 全局变量持久化在 .data/globals.json（已在 .gitignore 中）。
 */

import { existsSync, readFileSync, writeFileSync, mkdirSync, readdirSync, statSync } from 'node:fs';
import { networkInterfaces } from 'node:os';
import { join } from 'node:path';
import type { PageEntry } from './src/pages.config';

const ROOT = import.meta.dir;
const PORT = Number(process.env.PORT || 3033);
const DATA_DIR = join(ROOT, '.data');
const GLOBALS_FILE = join(DATA_DIR, 'globals.json');
const CONFIG_FILE = join(ROOT, 'src/pages.config.ts');

const MIME: Record<string, string> = {
  '.html': 'text/html; charset=utf-8',
  '.htm': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.ts': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.txt': 'text/plain; charset=utf-8',
  '.map': 'application/json; charset=utf-8',
};

const NO_STORE = { 'Cache-Control': 'no-store' };

/* ---------------- 全局变量 ---------------- */
function readGlobals(): Record<string, unknown> {
  try {
    if (existsSync(GLOBALS_FILE)) {
      return JSON.parse(readFileSync(GLOBALS_FILE, 'utf8'));
    }
  } catch (e) {
    console.error('[server] 读取全局变量失败:', e);
  }
  return {};
}

function writeGlobals(next: Record<string, unknown>) {
  mkdirSync(DATA_DIR, { recursive: true });
  writeFileSync(GLOBALS_FILE, JSON.stringify(next, null, 2), 'utf8');
}

/* ---------------- 页面清单（按 mtime 热加载） ---------------- */
type ConfigShape = { pages: PageEntry[]; site: { name: string; description: string } };
let configCache: ConfigShape | null = null;
let configStamp = '';

/**
 * 动态 import + 查询参数绕过 Bun 模块缓存：pages.config.ts 改动后下一次请求即可读到新菜单，
 * 无需重启服务。mtime 未变时复用缓存，避免每次请求都重新编译模块。
 */
async function loadConfig(): Promise<ConfigShape> {
  let stamp = '';
  try { stamp = String(statSync(CONFIG_FILE).mtimeMs); } catch { /* 配置文件暂时不可读 */ }
  if (!configCache || stamp !== configStamp) {
    const mod = await import(`./src/pages.config.ts?reload=${encodeURIComponent(stamp)}`);
    configCache = { pages: mod.pages, site: mod.site };
    configStamp = stamp;
    console.log('[config] 已加载页面清单：' + configCache.pages.length + ' 页');
  }
  return configCache;
}

async function manifest() {
  const { pages, site } = await loadConfig();
  const list: PageEntry[] = pages.map((p) => ({
    title: p.title,
    file: p.file,
    group: p.group,
    notes: p.notes,
    width: p.width ?? 1440,
  }));
  return { site, pages: list };
}

/* ---------------- 静态文件 ---------------- */
function isSafePath(rel: string): boolean {
  return !rel.replace(/\\/g, '/').split('/').some((seg) => seg === '..' || seg === '.');
}

function mimeOf(path: string): string {
  const ext = path.slice(path.lastIndexOf('.')).toLowerCase();
  return MIME[ext] || 'application/octet-stream';
}

/* ---------------- 实时预览（SSE 推送） ---------------- */
type ReloadKind = 'frame' | 'full' | 'manifest';
type LiveSend = (chunk: Uint8Array) => void;
const liveClients = new Set<LiveSend>();
const encoder = new TextEncoder();
let lastSnapshot: Map<string, number> | null = null;

/** 扫描需要触发预览刷新的文件及其修改时间 */
function scanLiveFiles(): Map<string, number> {
  const snap = new Map<string, number>();
  const walk = (dir: string) => {
    let entries;
    try { entries = readdirSync(dir, { withFileTypes: true }); } catch { return; }
    for (const entry of entries) {
      const p = join(dir, entry.name);
      if (entry.isDirectory()) walk(p);
      else if (/\.(html|htm|css)$/i.test(entry.name)) {
        try { snap.set(p, statSync(p).mtimeMs); } catch { /* 文件可能正在写入 */ }
      }
    }
  };
  walk(join(ROOT, 'pages'));
  for (const rel of ['assets/app.css', 'assets/player.css', 'assets/player.js', 'index.html', 'src/pages.config.ts']) {
    const p = join(ROOT, rel);
    try { if (existsSync(p)) snap.set(p, statSync(p).mtimeMs); } catch { /* 忽略 */ }
  }
  return snap;
}

/** 原型页面和页面样式只刷 iframe；菜单配置只重载清单；播放器外壳变了才重载整个工作台 */
function liveReloadKind(path: string): ReloadKind {
  if (path === CONFIG_FILE) return 'manifest';
  if (path.startsWith(join(ROOT, 'pages') + '/')) return 'frame';
  if (path.endsWith('app.css')) return 'frame';
  return 'full';
}

const RELOAD_LABEL: Record<ReloadKind, string> = {
  frame: '刷新画布',
  manifest: '重载菜单',
  full: '重载工作台',
};

function broadcastReload(kind: ReloadKind, file: string): void {
  const payload = encoder.encode('event: reload\ndata: ' + JSON.stringify({ kind, file }) + '\n\n');
  for (const send of [...liveClients]) {
    try { send(payload); } catch { liveClients.delete(send); }
  }
  console.log('[live] ' + RELOAD_LABEL[kind] + '：' + file.replace(ROOT + '/', ''));
}

// 轮询 mtime 而不是 fs.watch：跨平台稳定，且天然合并短时间内多次写入
setInterval(() => {
  const snap = scanLiveFiles();
  if (!lastSnapshot) { lastSnapshot = snap; return; }
  let changed: string | undefined;
  for (const [p, mtime] of snap) {
    if (lastSnapshot.get(p) !== mtime) { changed = p; break; }
  }
  if (!changed) {
    for (const p of lastSnapshot.keys()) {
      if (!snap.has(p)) { changed = p; break; }
    }
  }
  lastSnapshot = snap;
  if (changed) broadcastReload(liveReloadKind(changed), changed);
}, 400);

const server = Bun.serve({
  port: PORT,
  hostname: '0.0.0.0',
  // SSE 长连接需要保持：默认 idleTimeout 10 秒会把 /api/live 判定为空闲超时
  idleTimeout: 120,
  async fetch(req) {
    const url = new URL(req.url);
    let pathname = decodeURIComponent(url.pathname);

    /* ===== API ===== */
    if (pathname === '/api/live') {
      const stream = new ReadableStream<Uint8Array>({
        start(controller) {
          const send: LiveSend = (chunk) => controller.enqueue(chunk);
          liveClients.add(send);
          send(encoder.encode('event: ready\ndata: {}\n\n'));
          // 心跳：SSE 若长时间无数据会被判定空闲，定期发注释行保活
          const heartbeat = setInterval(() => {
            try {
              send(encoder.encode(': ping\n\n'));
            } catch {
              clearInterval(heartbeat);
            }
          }, 20000);
          req.signal.addEventListener('abort', () => {
            clearInterval(heartbeat);
            liveClients.delete(send);
            try { controller.close(); } catch { /* 已关闭 */ }
          }, { once: true });
        },
      });
      return new Response(stream, {
        headers: {
          'Content-Type': 'text/event-stream; charset=utf-8',
          'Cache-Control': 'no-cache, no-transform',
          Connection: 'keep-alive',
        },
      });
    }

    if (pathname === '/api/pages') {
      return Response.json(await manifest(), { headers: NO_STORE });
    }

    if (pathname === '/api/globals') {
      if (req.method === 'POST') {
        try {
          const body = await req.json();
          const next = { ...readGlobals(), ...(body && typeof body === 'object' ? body : {}) };
          writeGlobals(next);
          return Response.json({ ok: true, globals: next }, { headers: NO_STORE });
        } catch (e: any) {
          return Response.json({ ok: false, error: String(e) }, { headers: NO_STORE });
        }
      }
      return Response.json(readGlobals(), { headers: NO_STORE });
    }

    /* ===== 根路径 → 播放器 ===== */
    if (pathname === '/') pathname = '/index.html';

    /* ===== vendor：开源图标库（Phosphor Icons） ===== */
    const VENDOR_PREFIX = '/vendor/phosphor/';
    if (pathname.startsWith(VENDOR_PREFIX)) {
      const rel = 'node_modules/@phosphor-icons/web/' + pathname.slice(VENDOR_PREFIX.length);
      if (!isSafePath(rel)) return new Response('Forbidden', { status: 403 });
      const f = Bun.file(join(ROOT, rel));
      if (!(await f.exists())) return new Response('Not Found', { status: 404 });
      return new Response(f, {
        headers: { 'Content-Type': mimeOf(rel), 'Cache-Control': 'no-cache' },
      });
    }

    /* ===== 静态托管 ===== */
    const rel = pathname.replace(/^\/+/, '');
    if (!isSafePath(rel)) return new Response('Forbidden', { status: 403 });

    const filePath = join(ROOT, rel);
    let file = Bun.file(filePath);
    if (!(await file.exists())) {
      const idx = Bun.file(join(ROOT, rel, 'index.html'));
      if (await idx.exists()) {
        file = idx;
      } else {
        return new Response('Not Found', { status: 404 });
      }
    }

    return new Response(file, {
      headers: {
        'Content-Type': mimeOf(filePath),
        'Cache-Control': 'no-cache',
      },
    });
  },
});

/** 枚举本机内网 IPv4 地址，生成局域网访问地址 */
function lanAddresses(port: number): string[] {
  const out: string[] = [];
  for (const [name, addrs] of Object.entries(networkInterfaces())) {
    for (const a of addrs ?? []) {
      const v4 = a.family === 'IPv4' || (a.family as unknown) === 4;
      if (v4 && !a.internal) out.push(`http://${a.address}:${port}  (${name})`);
    }
  }
  return out;
}

console.log(`\n  原型服务已启动`);
console.log(`  工作台:    http://localhost:${server.port}`);
for (const addr of lanAddresses(server.port ?? PORT)) {
  console.log(`  局域网:    ${addr}`);
}
console.log(`  页面清单:  http://localhost:${server.port}/api/pages`);
console.log(`  实时预览:  http://localhost:${server.port}/api/live（工作台自动连接）`);
console.log(`  停止服务:  Ctrl+C\n`);
