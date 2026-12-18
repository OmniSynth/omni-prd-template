/* ============================================================
   原型工作台 —— 播放器逻辑（TypeScript 源码）
   编译产物：assets/player.js
   脱离 Axure 引擎，自研实现：页面树 / 缩放 / 调试 / 录制 / 说明
   ============================================================ */
import type { PageEntry } from './pages.config';

declare global {
  interface Document {
    /** iframe 事件是否已绑定 */
    __bound?: boolean;
  }
  interface HTMLElement {
    /** iframe body 尺寸观察是否已绑定 */
    __observed?: boolean;
  }
}

type ScaleMode = 'default' | 'width' | 'fit' | 'custom';
type PanelName = 'notes' | 'console' | 'record';

interface TraceEntry {
  time: string;
  msg: string;
  detail?: string;
}

interface RecordedEvent {
  type: string;
  detail: string;
  file?: string;
}

interface AppState {
  pages: PageEntry[];
  filtered: PageEntry[];
  currentIndex: number;
  panel: PanelName | null;
  scale: number;
  scaleMode: ScaleMode;
  panX: number;
  panY: number;
  globals: Record<string, unknown>;
  trace: TraceEntry[];
  tracePaused: boolean;
  recording: boolean;
  recorded: RecordedEvent[];
  collapsed: Record<string, boolean>;
}

(function () {
  'use strict';

  const $ = (id: string): HTMLElement => document.getElementById(id) as HTMLElement;
  const frame = $('mainFrame') as HTMLIFrameElement;
  const stage = $('stage');

  const state: AppState = {
    pages: [],
    filtered: [],
    currentIndex: -1,
    panel: null,
    scale: 1,
    scaleMode: 'default',
    panX: 0,
    panY: 0,
    globals: {},
    trace: [],
    tracePaused: false,
    recording: false,
    recorded: [],
    collapsed: {},
  };

  const ZOOM_VALUES = [25, 50, 75, 100, 150, 200, 250, 300, 400];

  /* ---------------- 工具 ---------------- */
  function errMsg(e: unknown): string {
    return e instanceof Error ? e.message : String(e);
  }

  function esc(s: unknown): string {
    const map: Record<string, string> = {
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
    };
    return String(s == null ? '' : s).replace(/[&<>"']/g, (c) => map[c]);
  }

  let toastTimer: ReturnType<typeof setTimeout> | null = null;
  function toast(msg: string): void {
    const t = $('toast');
    t.textContent = msg;
    t.classList.remove('opacity-0', 'translate-y-2');
    if (toastTimer !== null) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.add('opacity-0', 'translate-y-2'), 1800);
  }

  function status(msg: string): void { $('statusLeft').textContent = msg; }

  /* ---------------- 拖拽画布：自适应拖拽 / 抓手模式 / 空格 ---------------- */
  let spaceHeld = false;
  let panning = false;
  let panStart = { x: 0, y: 0, panX: 0, panY: 0 };
  let suppressFrameClick = false;

  /**
   * iframe 拖拽手势。只在「空白处」或「空格/中键」时建立；
   * 文字上按下根本不建立手势 —— 完全交给浏览器原生框选。
   */
  interface FrameGesture {
    startX: number;
    startY: number;
    parentX: number;       // 映射到父视口的坐标
    parentY: number;
    panX: number;
    panY: number;
    doc: Document;
    active: boolean;
    prevUserSelect: string; // 按下前 body 的 user-select，松手时恢复
    selectionOff: boolean;  // 本次手势是否临时禁用了文字选中
  }
  let frameGesture: FrameGesture | null = null;
  const DRAG_THRESHOLD = 5;

  function updateGrabState(): void {
    stage.classList.toggle('space-down', spaceHeld);
  }

  function isSpaceKey(e: KeyboardEvent): boolean {
    return e.code === 'Space' || e.key === ' ' || e.key === 'Spacebar';
  }

  /** iframe 元素来自另一个 realm，不能用父窗口的 instanceof 判断 */
  function isElement(t: EventTarget | null): t is Element {
    return !!t && (t as Element).nodeType === 1 && typeof (t as Element).tagName === 'string';
  }

  function isTypingTarget(t: EventTarget | null): boolean {
    if (!isElement(t)) return false;
    const tag = t.tagName.toUpperCase();
    return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' ||
      (t as HTMLElement).isContentEditable === true;
  }

  /**
   * 指针是否落在「可见文字的字形」上 —— 这是「框选」与「拖拽」互斥的唯一判据。
   *
   * 关键：不能用「命中元素有没有文本子节点」判断。标题文字所在的元素往往带 padding /
   * 行高 / 留白，鼠标明明落在这些空白处，命中的仍是那个含文字的元素，会被误判成文字而框选。
   *
   * 正确做法：把每个文本节点包成 Range，用 getClientRects() 取它实际渲染出的字形矩形，
   * 只有坐标真的落在某个字形矩形内才算「在文字上」。这样：
   *  - 点在字的笔画上 → 命中字形矩形 → 框选；
   *  - 点在标题的 padding、行间距、元素留白、图标、div 空白 → 不命中任何字形 → 拖拽。
   * caretRangeFromPoint 也不能用：它在空白处会吸附到最近插入点，必然误判。
   */
  function isOnText(doc: Document, x: number, y: number): boolean {
    const hit = doc.elementFromPoint(x, y);
    if (!isElement(hit)) return false;

    // 遍历命中元素子树里的文本节点，逐个用字形矩形判断
    const walker = doc.createTreeWalker(hit, NodeFilter.SHOW_TEXT);
    let node: Node | null;
    while ((node = walker.nextNode())) {
      if (node.nodeType !== 3) continue;
      const text = node.textContent || '';
      if (!text.trim()) continue;
      try {
        const range = doc.createRange();
        range.selectNodeContents(node);
        const rects = range.getClientRects();
        for (const r of rects) {
          // 字形矩形按 1px 容差判断，避免亚像素边界漏判
          if (x >= r.left - 1 && x <= r.right + 1 && y >= r.top - 1 && y <= r.bottom + 1) {
            return true;
          }
        }
      } catch { /* Range API 异常时视为非文字，交给拖拽 */ }
    }
    return false;
  }

  /** 禁用/恢复 iframe 内的文字选中，避免非文字区域拖动划选文字 */
  function setFrameSelection(doc: Document, off: boolean, prev: string): void {
    if (!doc.body) return;
    doc.body.style.userSelect = off ? 'none' : prev;
    const root = doc.documentElement;
    if (root) root.style.userSelect = off ? 'none' : '';
  }

  const CURSOR_STYLE_ID = '__workbench_drag_cursor__';

  /**
   * iframe 是独立文档，父窗口的 CSS 管不到内部光标。
   * 注入一条带 !important 的规则，用 html 上的 class 切换 grab / grabbing，
   * 覆盖原型页面里元素自身的 cursor（如按钮 pointer）。
   */
  function ensureCursorStyle(doc: Document): void {
    if (!doc.head || doc.getElementById(CURSOR_STYLE_ID)) return;
    const style = doc.createElement('style');
    style.id = CURSOR_STYLE_ID;
    style.textContent =
      'html.wb-pan-ready, html.wb-pan-ready * { cursor: grab !important; }' +
      'html.wb-panning, html.wb-panning * { cursor: grabbing !important; }';
    doc.head.appendChild(style);
  }

  /** mode: 'ready' 可拖拽抓手套 / 'panning' 拖拽中 / null 还原原型自身光标 */
  function setFrameCursor(doc: Document, mode: 'ready' | 'panning' | null): void {
    ensureCursorStyle(doc);
    const root = doc.documentElement;
    if (!root) return;
    root.classList.remove('wb-pan-ready', 'wb-panning');
    if (mode === 'ready') root.classList.add('wb-pan-ready');
    else if (mode === 'panning') root.classList.add('wb-panning');
  }

  function stopPan(): void {
    // 无论是否真正进入拖拽，都要清理手势，避免残留到下一次按下
    const g = frameGesture;
    frameGesture = null;
    if (g) {
      // 恢复本次手势临时禁用的文字选中
      if (g.selectionOff) setFrameSelection(g.doc, false, g.prevUserSelect);
      setFrameCursor(g.doc, null); // 还原原型自身光标
      if (g.active) {
        // 只有真正拖过才抑制 click；空白处的单击仍应触发原型交互
        suppressFrameClick = true;
        // click 在 mouseup 之后同步触发，这个定时器在其后清理标记
        setTimeout(() => { suppressFrameClick = false; }, 0);
      }
    }
    if (!panning) return;
    panning = false;
    stage.classList.remove('is-panning');
  }

  function setSpaceHeld(held: boolean): void {
    if (spaceHeld === held) return;
    spaceHeld = held;
    updateGrabState();
    // 松开空格时，即使鼠标还没抬起也要结束拖拽，避免状态卡住
    if (!held) stopPan();
  }

  function onKeyDown(e: KeyboardEvent): void {
    if (!isSpaceKey(e)) return;
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    if (isTypingTarget(e.target)) return;
    // 阻止空格滚动页面 / 触发当前焦点按钮
    e.preventDefault();
    setSpaceHeld(true);
  }

  function onKeyUp(e: KeyboardEvent): void {
    if (!isSpaceKey(e) || !spaceHeld) return;
    e.preventDefault();
    setSpaceHeld(false);
  }

  /* ---------------- 触摸板捏合缩放画布 ---------------- */
  const MIN_SCALE = 0.25;
  const MAX_SCALE = 4;

  /** 以视口坐标 (clientX, clientY) 为锚点缩放，保持该点下的画布内容不动 */
  function zoomAt(nextScale: number, clientX: number, clientY: number): void {
    const clamped = Math.max(MIN_SCALE, Math.min(MAX_SCALE, nextScale));
    const old = state.scale;
    if (Math.abs(clamped - old) < 0.0001) return;

    const rect = stage.getBoundingClientRect();
    const cx = clientX - rect.left;
    const cy = clientY - rect.top;
    const ratio = clamped / old;

    // (cx,cy) 对应的画布局部坐标 = (cx - panX) / scale；缩放后反解出新的平移量
    const nextPanX = cx - (cx - state.panX) * ratio;
    const nextPanY = cy - (cy - state.panY) * ratio;

    const wasCustom = state.scaleMode === 'custom';
    state.scale = clamped;
    state.scaleMode = 'custom';
    state.panX = nextPanX;
    state.panY = nextPanY;
    applyScale();

    if (!wasCustom) renderScaleMenu();
  }

  /** macOS 触摸板捏合在浏览器里表现为 ctrlKey=true 的 wheel 事件 */
  function handlePinchWheel(deltaY: number, clientX: number, clientY: number): void {
    const factor = Math.exp(-deltaY * 0.01);
    zoomAt(state.scale * factor, clientX, clientY);
  }

  function onStageWheel(e: WheelEvent): void {
    e.preventDefault();
    if (e.ctrlKey) {
      handlePinchWheel(e.deltaY, e.clientX, e.clientY);
      return;
    }
    // 普通双指滚动平移画板
    const unit = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? stage.clientHeight : 1;
    state.panX -= e.deltaX * unit;
    state.panY -= e.deltaY * unit;
    applyTransform();
  }

  /**
   * 指针下方是否存在「还能继续滚动」的原生容器（抽屉 body、长列表等）。
   * 有则把滚轮交给它，保留原型内部的原生滚动体验。
   */
  function hasScrollableAncestor(e: WheelEvent): boolean {
    if (!e.deltaY) return false;
    const doc = (e.currentTarget as Document | null)?.defaultView?.document;
    if (!doc) return false;
    let el = e.target as Element | null;
    while (el && el !== doc.body && el !== doc.documentElement) {
      if (!isElement(el)) break;
      const style = doc.defaultView?.getComputedStyle(el);
      if (!style) break;
      const oy = style.overflowY;
      if (oy === 'auto' || oy === 'scroll' || oy === 'overlay') {
        const max = el.scrollHeight - el.clientHeight;
        if (max > 1) {
          const atTop = el.scrollTop <= 0;
          const atBottom = el.scrollTop >= max - 1;
          if ((e.deltaY < 0 && !atTop) || (e.deltaY > 0 && !atBottom)) return true;
        }
      }
      el = el.parentElement;
    }
    return false;
  }

  function onFrameWheel(e: WheelEvent): void {
    if (e.ctrlKey) {
      e.preventDefault();
      // iframe 内的坐标要换算到父视口：先乘画布缩放，再加 iframe 的屏幕位置
      const rect = frame.getBoundingClientRect();
      handlePinchWheel(
        e.deltaY,
        rect.left + e.clientX * state.scale,
        rect.top + e.clientY * state.scale
      );
      return;
    }
    // 抽屉 / 长列表等原生滚动容器优先滚动
    if (hasScrollableAncestor(e)) return;
    // iframe 高度跟随内容、自身无滚动条：其余位置滚轮平移画板，查看长页面。
    // 与空格状态无关 —— 空格只切换「拖拽」，不影响「滚动」。
    e.preventDefault();
    const unit = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? stage.clientHeight : 1;
    state.panX -= e.deltaX * unit;
    state.panY -= e.deltaY * unit;
    applyTransform();
  }

  /** iframe 内坐标换算到父视口：clientX/Y 是相对 iframe 自身视口的，iframe 会随平移移动 */
  function framePointToParent(x: number, y: number): { x: number; y: number } {
    const rect = frame.getBoundingClientRect();
    return { x: rect.left + x * state.scale, y: rect.top + y * state.scale };
  }

  /**
   * 框选与拖拽严格互斥，判据只有一条：按下点是否在文字上。
   *  - 文字上（无空格/中键）：直接返回，完全不建手势 —— 浏览器原生框选文字，绝不平移画布。
   *  - 空白处：建手势 + 禁用选中 —— 拖动只平移画布，绝不框选文字。
   *  - 空格 / 中键：无视文字位置，强制建手势拖拽（明确意图）。
   */
  function onFrameMouseDown(e: MouseEvent): void {
    const middleButton = e.button === 1;
    if (e.button !== 0 && !middleButton) return;
    if (isTypingTarget(e.target)) return;
    const doc = (e.currentTarget as Document | null)?.defaultView?.document;
    if (!doc) return;
    const explicit = spaceHeld || middleButton;

    // 文字上 + 无明确拖拽意图 → 不接管，交给浏览器原生框选（互斥的另一半）
    if (!explicit && isOnText(doc, e.clientX, e.clientY)) {
      frameGesture = null;
      return;
    }

    if (middleButton) e.preventDefault(); // 阻止中键自动滚动
    const p = framePointToParent(e.clientX, e.clientY);
    const g: FrameGesture = {
      startX: e.clientX,
      startY: e.clientY,
      parentX: p.x,
      parentY: p.y,
      panX: state.panX,
      panY: state.panY,
      doc,
      active: false,
      prevUserSelect: doc.body?.style.userSelect || '',
      selectionOff: false,
    };
    frameGesture = g;

    // 建手势即禁用选中 + 清选区 + 抓手光标：这条路径上绝不会出现框选
    disableSelection(g);
    setFrameCursor(doc, 'ready');
  }

  /** 关闭 iframe 文字选中并清除当前选区（幂等） */
  function disableSelection(g: FrameGesture): void {
    if (!g.selectionOff) {
      setFrameSelection(g.doc, true, g.prevUserSelect);
      g.selectionOff = true;
    }
    try {
      g.doc.defaultView?.getSelection()?.removeAllRanges();
    } catch { /* 选区 API 可能不可用 */ }
  }

  function onFrameMouseMove(e: MouseEvent): void {
    const g = frameGesture;
    // 左键按钮位=1，中键=4；两种拖拽都要支持
    if (!g || !(e.buttons & 5)) return;

    if (!g.active) {
      // 超过阈值才算拖拽，避免空白处单击时手抖误位移
      if (Math.hypot(e.clientX - g.startX, e.clientY - g.startY) < DRAG_THRESHOLD) return;
      g.active = true;
      panning = true;
      stage.classList.add('is-panning');
      disableSelection(g); // 拖拽期间绝不划选文字（含空格/中键路径）
      setFrameCursor(g.doc, 'panning');
    }

    // 关键：每次都用当前 iframe 屏幕位置换算，否则画板移动会反过来改变 clientX，形成抖动/回弹
    const p = framePointToParent(e.clientX, e.clientY);
    state.panX = g.panX + (p.x - g.parentX);
    state.panY = g.panY + (p.y - g.parentY);
    applyTransform();
    e.preventDefault();
  }

  /** iframe 内抬起鼠标：鼠标按下期间事件被 iframe 捕获，父窗口的 mouseup 收不到 */
  function onFrameMouseUp(): void {
    stopPan();
  }

  function pageIcon(): string {
    return '<i class="ph ph-file-text tree-page-icon"></i>';
  }

  function arrowIcon(): string {
    return '<i class="ph ph-caret-right tree-group-arrow"></i>';
  }

  /* ---------------- 数据加载 ---------------- */
  async function fetchJson<T>(url: string, opts?: RequestInit): Promise<T> {
    const res = await fetch(url, Object.assign({ cache: 'no-store' }, opts || {}));
    if (!res.ok) throw new Error('HTTP ' + res.status);
    return res.json() as Promise<T>;
  }

  /**
   * @param keepView 菜单热更新专用：按 file 找回当前页，只刷新树/标题/说明，
   *                 不重设 iframe.src（避免打断正在看的页面与画布状态）
   */
  async function loadManifest(keepView = false): Promise<void> {
    const currentFile = keepView ? state.pages[state.currentIndex]?.file : undefined;
    try {
      const data = await fetchJson<{ pages: PageEntry[] }>('/api/pages');
      state.pages = data.pages || [];
      renderTree();

      if (keepView && currentFile) {
        const idx = state.pages.findIndex((p) => p.file === currentFile);
        if (idx >= 0) {
          state.currentIndex = idx;
          const p = state.pages[idx];
          $('pageTitle').textContent = p.title;
          $('pageCounter').textContent = state.pages.length > 1
            ? '(' + (idx + 1) + ' / ' + state.pages.length + ')' : '';
          highlightActive();
          renderNotes(p);
          applyPageWidth(p.width, true);
          status('菜单已更新 · ' + state.pages.length + ' 个页面');
          return;
        }
        // 当前页已从清单移除，回退到首页
      }

      const hash = decodeURIComponent(location.hash.replace(/^#/, ''));
      const idx = state.pages.findIndex((p) => p.file === hash);
      selectPage(idx >= 0 ? idx : (state.pages.length ? 0 : -1));
      status('已加载 ' + state.pages.length + ' 个页面');
    } catch (e) {
      $('pageTree').innerHTML = '<div class="px-3 py-6 text-center text-xs leading-relaxed text-ink-400">页面清单加载失败<br />' + esc(errMsg(e)) + '</div>';
      status('加载失败');
    }
  }

  /* ---------------- 页面树 ---------------- */
  function renderTree(filter = ''): void {
    const tree = $('pageTree');
    const kw = filter.trim().toLowerCase();
    state.filtered = state.pages.filter((p) =>
      !kw || p.title.toLowerCase().includes(kw) || p.file.toLowerCase().includes(kw));

    tree.innerHTML = '';

    if (!state.filtered.length) {
      tree.innerHTML = '<div class="px-3 py-6 text-center text-xs text-ink-400">没有匹配的页面</div>';
      return;
    }

    // 按 group 分组
    const groups = new Map<string, PageEntry[]>();
    state.filtered.forEach((p) => {
      const g = p.group || '';
      if (!groups.has(g)) groups.set(g, []);
      groups.get(g)!.push(p);
    });

    groups.forEach((items, groupName) => {
      if (!groupName) {
        items.forEach((p) => tree.appendChild(makePageBtn(p)));
        return;
      }
      const open = !kw && state.collapsed[groupName] !== true;
      const group = document.createElement('div');
      group.className = 'tree-group' + (open ? ' open' : '');

      const btn = document.createElement('button');
      btn.className = 'tree-group-btn';
      btn.innerHTML = arrowIcon() + '<span>' + esc(groupName) + '</span>' +
        '<span class="ml-auto text-[10px] text-ink-300">' + items.length + '</span>';
      btn.addEventListener('click', () => {
        // 每次都读当前状态，不能用渲染时缓存的 open（否则收起后再点仍是旧值）
        const isOpen = group.classList.contains('open');
        state.collapsed[groupName] = isOpen;
        group.classList.toggle('open', !isOpen);
        const list = group.querySelector<HTMLElement>('.tree-list');
        list?.classList.toggle('hidden', isOpen);
      });
      group.appendChild(btn);

      const list = document.createElement('div');
      list.className = 'tree-list' + (open ? '' : ' hidden');
      items.forEach((p) => list.appendChild(makePageBtn(p)));
      group.appendChild(list);
      tree.appendChild(group);
    });

    highlightActive();
  }

  function makePageBtn(p: PageEntry): HTMLButtonElement {
    const realIdx = state.pages.indexOf(p);
    const btn = document.createElement('button');
    btn.className = 'tree-page';
    btn.dataset.idx = String(realIdx);
    btn.innerHTML = pageIcon() + '<span class="truncate">' + esc(p.title) + '</span>';
    btn.title = p.title + '  (' + p.file + ')';
    btn.addEventListener('click', () => selectPage(realIdx));
    return btn;
  }

  function highlightActive(): void {
    document.querySelectorAll<HTMLElement>('.tree-page').forEach((el) => {
      el.classList.toggle('active', Number(el.dataset.idx) === state.currentIndex);
    });
  }

  /* ---------------- 页面切换 ---------------- */
  function selectPage(idx: number): void {
    if (idx < 0 || idx >= state.pages.length) return;
    state.currentIndex = idx;
    const p = state.pages[idx];

    $('pageTitle').textContent = p.title;
    $('pageCounter').textContent = state.pages.length > 1
      ? '(' + (idx + 1) + ' / ' + state.pages.length + ')' : '';
    highlightActive();

    if (location.hash !== '#' + encodeURIComponent(p.file)) {
      history.replaceState(null, '', '#' + encodeURIComponent(p.file));
    }

    frame.style.height = '400px';
    frame.src = '/pages/' + encodeURI(p.file);
    status('打开页面：' + p.title);

    if (state.recording) {
      state.recorded.push({ type: 'page', detail: p.title, file: p.file });
      renderRecord();
    }
    addTrace('Navigate', p.title);
    renderNotes(p);
    // 切页时不同步高度：此时文档还是旧的，同步会把旧页面的高度带过来
    applyPageWidth(p.width, true);
    resetCanvasPosition();
  }

  function gotoOffset(delta: number): void {
    const next = state.currentIndex + delta;
    if (next < 0 || next >= state.pages.length) {
      toast(delta < 0 ? '已是第一页' : '已是最后一页');
      return;
    }
    selectPage(next);
  }

  function applyPageWidth(width?: number, skipSync = false): void {
    const wrap = $('frameWrap');
    const w = width || 1440;
    wrap.style.width = w + 'px';
    frame.style.width = w + 'px';
    if (!skipSync) syncFrameHeight();
  }

  /** iframe 高度跟随页面内容；内容不足时补足到视口高度 */
  function syncFrameHeight(): void {
    try {
      const doc = frame.contentDocument;
      if (!doc || !doc.body) return;
      // 关键：先把 iframe 高度归零再量，否则 scrollHeight 永远不小于当前 iframe 高度，
      // 从长页面切到短页面时高度只增不减，底部留出大片空白。
      frame.style.height = '0px';
      const contentH = Math.max(
        doc.body.scrollHeight,
        doc.documentElement ? doc.documentElement.scrollHeight : 0
      );
      frame.style.height = Math.max(contentH, 400) + 'px';
    } catch {
      frame.style.height = Math.max($('stage').clientHeight, 400) + 'px';
    }
  }

  /* ---------------- 缩放 ---------------- */
  function renderScaleMenu(): void {
    const modes = $('scaleModes');
    const values = $('scaleValues');

    const modeDefs: Array<{ key: ScaleMode; label: string }> = [
      { key: 'default', label: '默认缩放' },
      { key: 'width', label: '适应宽度' },
      { key: 'fit', label: '适应高度' },
    ];
    modes.innerHTML = modeDefs.map((m) =>
      '<div class="scale-item' + (state.scaleMode === m.key ? ' checked' : '') + '" data-mode="' + m.key + '">' +
      '<span class="scale-radio"></span><span>' + m.label + '</span></div>').join('');

    values.innerHTML = ZOOM_VALUES.map((v) =>
      '<div class="scale-item' + (state.scaleMode === 'custom' && Math.round(state.scale * 100) === v ? ' checked' : '') +
      '" data-value="' + v + '">' + v + '%</div>').join('');

    modes.querySelectorAll<HTMLElement>('.scale-item').forEach((el) => {
      el.addEventListener('click', () => {
        state.scaleMode = el.dataset.mode as ScaleMode;
        applyScaleMode();
        renderScaleMenu();
      });
    });
    values.querySelectorAll<HTMLElement>('.scale-item').forEach((el) => {
      el.addEventListener('click', () => {
        state.scaleMode = 'custom';
        // data-value 是百分数，需换算为倍数
        state.scale = Number(el.dataset.value) / 100;
        applyScale();
        resetCanvasPosition();
        renderScaleMenu();
        closeMenus();
      });
    });
  }

  /** 画板位置由 panX/panY 决定，不再依赖 overflow 滚动，因此可移到任意坐标 */
  function applyTransform(): void {
    $('frameWrap').style.transform =
      'translate(' + state.panX + 'px, ' + state.panY + 'px) scale(' + state.scale + ')';
  }

  /** 默认回到 0,0（仍可随后自由平移，不受滚动边界限制） */
  function resetCanvasPosition(): void {
    state.panX = 0;
    state.panY = 0;
    applyTransform();
  }

  function applyScaleMode(): void {
    const stageEl = $('stage');
    const wrap = $('frameWrap');
    const baseW = parseInt(wrap.style.width, 10) || 1440;
    if (state.scaleMode === 'width') {
      const avail = stageEl.clientWidth;
      state.scale = Math.max(0.25, Math.min(2, avail / baseW));
      $('scaleLabel').textContent = Math.round(state.scale * 100) + '%';
    } else if (state.scaleMode === 'fit') {
      const base = frame.offsetHeight || 800;
      state.scale = Math.max(0.25, Math.min(2, stageEl.clientHeight / base));
      $('scaleLabel').textContent = Math.round(state.scale * 100) + '%';
    } else {
      state.scale = 1;
      $('scaleLabel').textContent = '100%';
    }
    applyScale();
    resetCanvasPosition();
  }

  function applyScale(): void {
    // 逻辑尺寸（未缩放）仍由 width / height 决定，transform 只负责显示
    applyTransform();
    if (state.scaleMode === 'custom') {
      $('scaleLabel').textContent = Math.round(state.scale * 100) + '%';
    }
  }

  /* ---------------- 说明面板 ---------------- */
  function renderNotes(p?: PageEntry): void {
    const empty = $('notesEmpty');
    const content = $('notesContent');
    if (p && p.notes) {
      content.innerHTML = p.notes;
      content.classList.remove('hidden');
      empty.classList.add('hidden');
    } else {
      content.innerHTML = '';
      content.classList.add('hidden');
      empty.classList.remove('hidden');
    }
  }

  /* ---------------- 事件追踪 ---------------- */
  function addTrace(msg: string, detail?: string): void {
    if (state.tracePaused) return;
    const now = new Date();
    const time = now.toLocaleTimeString('zh-CN', { hour12: false }) + '.' +
      String(now.getMilliseconds()).padStart(3, '0');
    state.trace.push({ time, msg, detail });
    $('traceCount').textContent = state.trace.length + ' 事件';
    renderTrace();
  }

  function renderTrace(): void {
    const box = $('traceBox');
    if (!state.trace.length) {
      box.innerHTML = '<div class="py-4 text-center text-xs text-ink-400">暂无事件</div>';
      return;
    }
    box.innerHTML = state.trace.slice().reverse().map((t) =>
      '<div class="trace-row"><span class="trace-time">' + esc(t.time) + '</span>' +
      '<span class="trace-msg">' + esc(t.msg) + '</span>' +
      '<span class="trace-detail">' + esc(t.detail || '') + '</span></div>').join('');
  }

  /* ---------------- 全局变量 ---------------- */
  async function loadGlobals(): Promise<void> {
    try {
      state.globals = await fetchJson<Record<string, unknown>>('/api/globals');
      renderGlobals();
    } catch {
      $('globalsBox').innerHTML = '<span class="text-ink-400">加载失败</span>';
    }
  }

  function renderGlobals(): void {
    const keys = Object.keys(state.globals || {});
    const html = keys.length
      ? keys.map((k) => '<div class="flex gap-2 border-b border-dashed border-ink-100 py-0.5">' +
        '<span class="text-emerald-700">' + esc(k) + '</span>' +
        '<span class="break-all text-ink-600">' + esc(JSON.stringify(state.globals[k])) + '</span></div>').join('')
      : '<span class="text-ink-400">（无）</span>';
    $('globalsBox').innerHTML = html;
    $('moreGlobals').innerHTML = html;
  }

  /* ---------------- 录制回放 ---------------- */
  function renderRecord(): void {
    const box = $('recordList');
    if (!state.recorded.length) {
      box.innerHTML = '<div class="py-6 text-center text-xs leading-relaxed text-ink-400">点击「录制」后<br />页面切换与交互将被记录</div>';
    } else {
      box.innerHTML = state.recorded.map((ev, i) =>
        '<div class="record-row"><span class="record-idx">' + (i + 1) + '</span>' +
        '<span class="record-type">' + esc(ev.type) + '</span>' +
        '<span class="record-detail">' + esc(ev.detail || '') + '</span></div>').join('');
    }
    ($('btnPlay') as HTMLButtonElement).disabled = state.recorded.length === 0;
  }

  async function playRecording(): Promise<void> {
    if (!state.recorded.length || state.recording) return;
    toast('开始回放（' + state.recorded.length + ' 步）');
    status('回放中…');
    for (const ev of state.recorded) {
      await new Promise<void>((r) => setTimeout(r, 450));
      if (ev.type === 'page' && ev.file) {
        const idx = state.pages.findIndex((p) => p.file === ev.file);
        if (idx >= 0) selectPage(idx);
      } else {
        addTrace('Replay', ev.type + ' ' + (ev.detail || ''));
      }
    }
    status('回放完成');
    toast('回放完成');
  }

  /* ---------------- iframe 事件捕获 ---------------- */
  function bindFrameEvents(): void {
    try {
      const win = frame.contentWindow;
      if (!win) return;
      const doc = win.document;
      if (!doc) return;

      // 同一页面重复加载时重新绑定
      if (!doc.__bound) {
        doc.__bound = true;

        doc.addEventListener('mousedown', onFrameMouseDown, true);
        doc.addEventListener('mousemove', onFrameMouseMove, { capture: true, passive: false });
        doc.addEventListener('mouseup', onFrameMouseUp, true);

        doc.addEventListener('click', (e) => {
          if (suppressFrameClick) {
            e.stopPropagation();
            e.preventDefault();
            return;
          }
          const el = e.target as Element | null;
          const sel = el && el.id ? '#' + el.id
            : (el && el.tagName ? el.tagName.toLowerCase() : 'unknown');
          addTrace('Click', sel);
          if (state.recording) {
            state.recorded.push({ type: 'click', detail: sel });
            renderRecord();
          }
        }, true);

        doc.addEventListener('input', (e) => {
          const el = e.target as HTMLInputElement | null;
          const sel = el && el.id ? '#' + el.id : 'input';
          addTrace('TextChange', sel);
          if (state.recording) {
            state.recorded.push({
              type: 'input', detail: sel + ' = ' + (el?.value || '')
            });
            renderRecord();
          }
        }, true);

        // iframe 获得焦点时，键盘/捏合事件不会冒泡到父窗口，需要在内部转发
        doc.addEventListener('keydown', onKeyDown, true);
        doc.addEventListener('keyup', onKeyUp, true);
        doc.addEventListener('wheel', onFrameWheel, { capture: true, passive: false });
        win.addEventListener('blur', () => setSpaceHeld(false));
      }

      // 内容高度变化时同步 iframe 高度
      if (doc.body && !doc.body.__observed) {
        doc.body.__observed = true;
        if (typeof ResizeObserver !== 'undefined') {
          new ResizeObserver(() => syncFrameHeight()).observe(doc.body);
        }
      }
    } catch {
      /* 跨域时忽略 */
    }
  }

  /* ---------------- 面板 ---------------- */
  function togglePanel(name?: string): void {
    if (!name) return;
    if (state.panel === name) { closePanel(); return; }
    state.panel = name as PanelName;
    const panel = $('sidePanel');
    panel.classList.remove('hidden');
    panel.classList.add('flex');
    document.querySelectorAll<HTMLElement>('[data-panel-body]').forEach((s) => s.classList.add('hidden'));
    const body = document.querySelector<HTMLElement>('[data-panel-body="' + name + '"]');
    if (body) body.classList.remove('hidden');
    document.querySelectorAll<HTMLElement>('.panel-btn').forEach((b) =>
      b.classList.toggle('active', b.dataset.panel === name));
    const titles: Record<string, string> = {
      notes: '页面说明', console: '调试控制台', record: '录制回放',
    };
    $('panelTitle').textContent = titles[name] || name;
    if (name === 'console') { void loadGlobals(); renderTrace(); }
    if (name === 'record') renderRecord();
  }

  function closePanel(): void {
    state.panel = null;
    $('sidePanel').classList.add('hidden');
    $('sidePanel').classList.remove('flex');
    document.querySelectorAll<HTMLElement>('.panel-btn').forEach((b) => b.classList.remove('active'));
  }

  /* ---------------- 菜单开关 ---------------- */
  function closeMenus(): void {
    $('scaleMenu').classList.add('hidden');
    $('moreMenu').classList.add('hidden');
  }

  /* ---------------- 事件绑定 ---------------- */
  function bindUI(): void {
    $('btnToggleSidebar').addEventListener('click', () => {
      const sidebar = $('sidebar');
      sidebar.style.width = ''; // 清掉拖动分隔条留下的内联宽度，否则折叠样式会被覆盖
      sidebar.classList.toggle('collapsed');
      setTimeout(resetCanvasPosition, 220);
    });

    $('btnPrev').addEventListener('click', () => gotoOffset(-1));
    $('btnNext').addEventListener('click', () => gotoOffset(1));
    $('btnRefresh').addEventListener('click', () => { void loadManifest(); });

    $('btnOpenTab').addEventListener('click', () => {
      const p = state.pages[state.currentIndex];
      if (p) window.open('/pages/' + encodeURI(p.file), '_blank');
    });

    // 缩放菜单
    $('btnScale').addEventListener('click', (e) => {
      e.stopPropagation();
      $('moreMenu').classList.add('hidden');
      $('scaleMenu').classList.toggle('hidden');
    });

    // 更多菜单
    $('btnMore').addEventListener('click', (e) => {
      e.stopPropagation();
      $('scaleMenu').classList.add('hidden');
      $('moreMenu').classList.toggle('hidden');
    });
    document.addEventListener('click', closeMenus);

    // 菜单项
    document.querySelectorAll<HTMLElement>('#moreMenu [data-act]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        closeMenus();
        const act = btn.dataset.act;
        if (act === 'reload-all') { void loadManifest(); toast('已重新加载'); }
        else if (act === 'reset-globals') { await resetGlobals(); }
        else if (act === 'clear-record') {
          state.recorded = []; renderRecord();
          $('recordStatus').textContent = '就绪';
        }
      });
    });

    // 面板按钮
    document.querySelectorAll<HTMLElement>('.panel-btn').forEach((b) =>
      b.addEventListener('click', () => togglePanel(b.dataset.panel)));
    $('panelClose').addEventListener('click', closePanel);

    // 搜索
    const search = $('searchInput') as HTMLInputElement;
    search.addEventListener('input', () => {
      $('searchClear').classList.toggle('hidden', !search.value);
      renderTree(search.value);
    });
    $('searchClear').addEventListener('click', () => {
      search.value = '';
      $('searchClear').classList.add('hidden');
      renderTree();
    });

    $('btnExpandAll').addEventListener('click', () => {
      // 有分组收起 → 全部展开；全展开 → 全部收起
      const groups = Array.from(new Set(
        state.pages.map((p) => p.group).filter((g): g is string => Boolean(g))
      ));
      const anyClosed = groups.some((g) => state.collapsed[g] === true);
      groups.forEach((g) => { state.collapsed[g] = !anyClosed; });
      renderTree(search.value);
    });

    // 调试面板
    $('btnTraceClear').addEventListener('click', () => {
      state.trace = [];
      $('traceCount').textContent = '0 事件';
      renderTrace();
    });
    $('btnTracePause').addEventListener('click', (e) => {
      state.tracePaused = !state.tracePaused;
      (e.target as HTMLElement).textContent = state.tracePaused ? '继续' : '暂停';
      toast(state.tracePaused ? '已暂停追踪' : '已继续追踪');
    });

    // 录制面板
    $('btnRecord').addEventListener('click', () => {
      state.recording = !state.recording;
      $('btnRecord').classList.toggle('recording', state.recording);
      $('recordLabel').textContent = state.recording ? '停止' : '录制';
      $('recordStatus').textContent = state.recording
        ? '录制中 · ' + state.recorded.length + ' 步'
        : (state.recorded.length ? '已录制 ' + state.recorded.length + ' 步' : '就绪');
      if (state.recording) { state.recorded = []; renderRecord(); }
      toast(state.recording ? '开始录制' : '停止录制');
    });
    $('btnPlay').addEventListener('click', () => { void playRecording(); });
    $('btnRecClear').addEventListener('click', () => {
      state.recorded = []; renderRecord();
      $('recordStatus').textContent = '就绪';
    });

    // 侧栏拖动
    const splitter = $('splitter');
    let dragging = false;
    splitter.addEventListener('mousedown', (e) => {
      dragging = true; e.preventDefault();
    });
    window.addEventListener('mousemove', (e) => {
      if (!dragging) return;
      const w = Math.max(160, Math.min(460, e.clientX));
      $('sidebar').style.width = w + 'px';
    });
    window.addEventListener('mouseup', () => { dragging = false; });

    // 空格拖拽画布：直接改画板坐标，不受滚动边界限制
    stage.addEventListener('mousedown', (e) => {
      if (e.button !== 0) return;
      e.preventDefault();
      panning = true;
      panStart = {
        x: e.clientX, y: e.clientY,
        panX: state.panX, panY: state.panY,
      };
      stage.classList.add('is-panning');
    });
    window.addEventListener('mousemove', (e) => {
      if (!panning) return;
      e.preventDefault();
      state.panX = panStart.panX + (e.clientX - panStart.x);
      state.panY = panStart.panY + (e.clientY - panStart.y);
      applyTransform();
    });
    window.addEventListener('mouseup', stopPan);

    // 触摸板捏合：拦截浏览器整页缩放，只缩放画布（passive:false 才能 preventDefault）
    stage.addEventListener('wheel', onStageWheel, { passive: false });

    // 键盘：空格平移 + 方向键翻页
    window.addEventListener('keydown', (e) => {
      if (isSpaceKey(e)) { onKeyDown(e); return; }
      const t = e.target;
      if (isTypingTarget(t)) return;
      if (e.key === 'ArrowLeft') { e.preventDefault(); gotoOffset(-1); }
      else if (e.key === 'ArrowRight') { e.preventDefault(); gotoOffset(1); }
    });
    window.addEventListener('keyup', onKeyUp);
    window.addEventListener('blur', () => setSpaceHeld(false));

    // iframe 加载
    frame.addEventListener('load', () => {
      bindFrameEvents();
      syncFrameHeight();
      resetCanvasPosition();
    });
    window.addEventListener('resize', () => {
      syncFrameHeight();
      if (state.scaleMode !== 'custom') applyScaleMode();
      else resetCanvasPosition();
    });

    window.addEventListener('hashchange', () => {
      const f = decodeURIComponent(location.hash.replace(/^#/, ''));
      const idx = state.pages.findIndex((p) => p.file === f);
      if (idx >= 0 && idx !== state.currentIndex) selectPage(idx);
    });
  }

  async function resetGlobals(): Promise<void> {
    try {
      await fetchJson('/api/globals', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({}),
      });
      void loadGlobals();
      toast('全局变量已重置');
    } catch (e) {
      toast('重置失败：' + errMsg(e));
    }
  }

  /* ---------------- 实时预览 ---------------- */
  /**
   * 判断变更文件是否影响当前画布。
   * 只有「当前页 HTML」或「共享样式（app.css / pages 下的 css）」才需要刷新；
   * 改其他原型页时保持当前画布不动，避免无谓闪烁和滚动位置丢失。
   */
  function frameChangeAffectsCurrent(file: string): boolean {
    const normalized = file.replace(/\\/g, '/');
    const marker = '/pages/';
    const at = normalized.indexOf(marker);
    if (at >= 0) {
      const rel = normalized.slice(at + marker.length);
      if (/\.css$/i.test(rel)) return true;        // pages 下的共享样式影响所有页
      const current = state.pages[state.currentIndex]?.file;
      return !current || rel === current;          // 匹配不到当前页时保守刷新
    }
    return true;                                   // assets/app.css 等全局样式
  }

  function setupLiveReload(): void {
    if (typeof EventSource === 'undefined') return;
    const es = new EventSource('/api/live');
    es.addEventListener('reload', (e) => {
      let data: { kind: 'frame' | 'full' | 'manifest'; file: string };
      try { data = JSON.parse((e as MessageEvent).data as string); } catch { return; }
      const name = data.file.split('/').pop() || data.file;
      if (data.kind === 'full') { location.reload(); return; }
      if (data.kind === 'manifest') {
        void loadManifest(true).then(() => toast('菜单已更新：' + name));
        return;
      }
      if (!frameChangeAffectsCurrent(data.file)) {
        status('其他页面已更新：' + name + '（当前页未受影响）');
        return;
      }
      // 只刷新 iframe，保留工作台的页码、缩放、面板等状态
      try {
        const win = frame.contentWindow;
        if (win) win.location.reload();
        else frame.src = frame.src;
      } catch {
        frame.src = frame.src + (frame.src.includes('?') ? '&' : '?') + '_=' + Date.now();
      }
      status('已热更新：' + name);
      toast('已更新：' + name);
    });
  }

  /* ---------------- 悬浮提示（data-tip 委托） ---------------- */
  const tip = document.createElement('div');
  tip.className = 'tooltip';
  tip.setAttribute('role', 'tooltip');
  document.body.appendChild(tip);
  let tipTarget: HTMLElement | null = null;

  function showTip(el: HTMLElement): void {
    tip.textContent = el.dataset.tip || '';
    tip.classList.add('show');
    const r = el.getBoundingClientRect();
    const tw = tip.offsetWidth, th = tip.offsetHeight;
    let left = r.left + r.width / 2 - tw / 2;
    left = Math.max(8, Math.min(left, window.innerWidth - tw - 8));
    let top = r.bottom + 6;
    if (top + th > window.innerHeight - 8) top = r.top - th - 6;
    tip.style.left = left + 'px';
    tip.style.top = top + 'px';
  }
  function hideTip(): void {
    tipTarget = null;
    tip.classList.remove('show');
  }
  document.addEventListener('mouseover', (e) => {
    const target = e.target as Element | null;
    const el = target?.closest ? target.closest<HTMLElement>('[data-tip]') : null;
    if (el && el !== tipTarget) { tipTarget = el; showTip(el); }
    else if (!el) hideTip();
  });
  document.addEventListener('mousedown', hideTip);
  window.addEventListener('blur', hideTip);
  document.addEventListener('scroll', hideTip, true);

  /* ---------------- 启动 ---------------- */
  updateGrabState();
  bindUI();
  setupLiveReload();
  renderScaleMenu();
  renderTrace();
  renderRecord();
  void loadManifest();
  void loadGlobals();
})();
