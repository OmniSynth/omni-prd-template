# OmniSynth 原型工作台

用 **AI** 直接写原型页面的工作台：**bun** 提供本地服务，**Tailwind v4** 负责样式，自研播放器负责页面管理与调试。

页面就是普通 HTML —— 你说需求，我写页面，刷新即可预览。

---

## 一、快速启动

```bash
cd omni-prd-template   # 进入项目根目录（若已在目录内可省略）
bun install     # 首次：安装 Tailwind / TypeScript 依赖
bun run dev     # 同时启动 CSS 监听 + TS 编译监听 + 本地服务
```

- 工作台：<http://localhost:3033>
- 自定义端口：`PORT=8080 bun run dev`
- 停止：`Ctrl+C`

其他命令：

```bash
bun run build       # 单次构建样式 + 播放器脚本（CI / 提交前用）
bun run typecheck   # 全项目 TypeScript 类型检查
bun run start       # 先构建产物再启动服务（不监听）
```

> `bun run dev` 会并行跑三个进程：`tailwindcss --watch=always` 监听 `src/styles/` 与 `pages/`，`bun build --watch` 把 `src/player.ts` 编译到 `assets/player.js`，`bun run server.ts` 提供服务。

**实时预览**：工作台会自动连接 `/api/live`（SSE）。修改 `pages/` 下的页面或 `assets/app.css` 时，服务推送事件，工作台自动刷新 iframe，无需手动刷新浏览器；修改 `index.html`、`assets/player.css` 或播放器脚本时，工作台自动整页重载。`bun run start` 不带监听进程，实时预览仍可用，但样式与脚本需要重新 `bun run build`。

**画布交互**：「框选文字」与「拖动画布」严格互斥，判据是按下点是否在文字上。① **文字上**——按下不接管、交给浏览器原生框选，绝不平移画布；② **空白处（非文字）**——按下显示抓手光标、拖动只平移画布，禁用文字选中，绝不框选。**按住空格**或**中键**拖拽可在任意位置强制平移（此时禁用选中）。画布外灰色区域可直接左键拖拽。滚动无需空格：滚轮/触摸板双指滚动平移画布查看长页面（空格按下时同样可滚动），抽屉/长列表等原生滚动容器内保留其自身滚动；捏合缩放。

---

## 二、目录结构

```
prototype-workbench/
├── index.html              # ★ 播放器外壳（页面树 / 缩放 / 调试 / 录制）
├── server.ts               # ★ bun 服务：静态托管 + 页面清单 API + 全局变量 API
├── package.json            #   脚本与 Tailwind 依赖
│
├── pages/                  # ★ 原型页面（普通 HTML + Tailwind 类名）
│   └── blank.html
│
├── src/
│   ├── pages.config.ts     # ★ 页面清单（唯一注册入口）
│   ├── player.ts           # ★ 播放器逻辑（TypeScript 源码）
│   └── styles/app.css      # ★ 样式源文件（Tailwind 入口 + 设计 token + 组件类）
│
└── assets/
    ├── app.css             #   Tailwind 构建产物（git 忽略，自动生成）
    ├── player.css          #   播放器专用样式
    ├── player.js           #   player.ts 的编译产物（git 忽略，自动生成）
    └── icons/              # ★ 品牌 logo（favicon 系列）
```

**分层**
- **框架层**：`index.html`、`assets/player.*`、`server.ts`、`src/styles/app.css`
- **内容层**：`pages/` 下的页面、`src/pages.config.ts` 的清单条目

---

## 三、写一个新页面

### 1. 建页面文件

在 `pages/` 下创建 HTML（可直接复制 `blank.html` 作为起点）：

```html
<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
  <title>我的页面</title>
  <link rel="icon" href="/assets/icons/favicon.ico" sizes="any" />
  <link rel="icon" type="image/png" sizes="32x32" href="/assets/icons/favicon-32x32.png" />
  <link rel="stylesheet" href="/assets/app.css" />
</head>
<body>
  <div class="canvas">
    <header class="sticky top-0 z-10 flex h-14 items-center justify-between border-b border-ink-200 bg-white">
      <h1 class="text-base font-medium text-ink-900">我的页面</h1>
    </header>
    <main>
      <section class="card">
        <div class="section-title">区块标题</div>
        <p class="text-sm text-ink-600">内容</p>
      </section>
    </main>
  </div>
</body>
</html>
```

### 2. 注册到清单

编辑 `src/pages.config.ts`：

```ts
{
  title: '我的页面',
  file: 'my-page.html',      // pages/ 下的文件名
  group: '流程',              // 可选，页面树里分组
  notes: '<p>页面说明，显示在右侧「说明」面板</p>',
  width: 375,                // 画布基准宽度，移动端 375 / 桌面 1440
}
```

### 3. 刷新播放器

页面树自动出现新页面。**无需重启服务**（清单每次请求实时读取配置）。

---

## 四、样式体系

### 设计 token

全部定义在 `src/styles/app.css` 的 `@theme` 块，改一处即全局生效：

| token | 说明 |
|---|---|
| `--color-brand-*` | 主色（50–900），对应强调蓝 |
| `--color-ink-*` | 中性色（50–900），用于文字与边框 |
| `--color-success/warning/danger/info` | 语义色 |
| `--font-sans` / `--font-mono` | 字体 |
| `--spacing-canvas-mobile` / `--spacing-canvas-desktop` | 画布基准宽度（375 / 1440） |

### 内置组件类

```html
<div class="card">…</div>                  <!-- 卡片 -->
<button class="btn-primary">主按钮</button>  <!-- btn-primary / btn-secondary / btn-ghost / btn-danger -->
<button class="btn-secondary">次按钮</button>
<div class="btn-group">…</div>             <!-- 等宽按钮组 -->
<input class="field" />                     <!-- 输入框 -->
<label class="label">标题</label>
<span class="badge-brand">标签</span>       <!-- badge-brand/success/warning/danger/neutral -->
<div class="section-title">分区标题</div>
<div class="list-item">…</div>             <!-- 列表项 -->
<div class="tabbar">…</div>                <!-- 移动端底部标签栏 -->
```

新增自定义组件时，在 `src/styles/app.css` 里用 `@utility` 定义（Tailwind v4 要求，不能用 `@layer components`）：

```css
@utility my-card {
  @apply rounded-xl border border-ink-200 bg-white;
}
```

> 注意：`@apply` 引用的每个色阶都必须在 `@theme` 里已定义，否则构建报 `Cannot apply unknown utility class`。

### 图标（开源 Phosphor Icons）

项目统一使用 [Phosphor Icons](https://phosphoricons.com)（MIT，本地安装 `@phosphor-icons/web`，经 `/vendor/phosphor/` 由 bun 服务托管，不依赖 CDN）。

- **播放器外壳**：`index.html` 已全局引入，直接写 `<i class="ph ph-arrows-clockwise"></i>`
- **原型页面**：在页面 `<head>` 加一行即可使用：
  ```html
  <link rel="stylesheet" href="/vendor/phosphor/src/regular/style.css" />
  ```
  ```html
  <i class="ph ph-globe"></i>   <!-- 图标名见 phosphoricons.com，font-size 控制大小 -->
  ```
- 其他字重（bold / fill / duotone 等）同理：`/vendor/phosphor/src/<字重>/style.css`，类前缀 `ph-bold` / `ph-fill` / `ph-duotone`

### 画布基准

- `.canvas` —— 桌面端 1440px 基准，窄屏时自适应
- `.canvas-mobile` —— 固定 375px 基准，按 iPhone 宽度审阅移动端原型
- `pb-safe-nav` —— 底部标签栏留白
- `scrollbar-none` —— 隐藏滚动条但保留滚动

---

## 五、播放器能力

| 能力 | 说明 |
|---|---|
| 页面树 | 分组折叠、搜索过滤、当前页高亮 |
| 页面导航 | 上/下一页按钮、`←` `→` 快捷键、URL hash 定位 |
| 缩放 | 默认 / 适应宽度 / 适应高度 / 25%–400% 自定义 |
| 页面说明 | 读取清单里的 `notes`，右侧面板展示 |
| 调试控制台 | 捕获页面点击与输入事件、查看全局变量 |
| 录制回放 | 记录页面切换与交互动作，按序回放 |
| 侧栏 | 折叠 / 拖动调宽 |
| 新窗口 | 在浏览器标签页独立打开当前页面 |

---

## 六、API

| 端点 | 方法 | 说明 |
|---|---|---|
| `/api/pages` | GET | 页面清单（来自 `src/pages.config.ts`） |
| `/api/globals` | GET | 读取全局变量 |
| `/api/globals` | POST | 写入全局变量（body 为 JSON），持久化到 `.data/globals.json` |

全局变量可在页面中读写：

```js
await fetch('/api/globals', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ userName: '张三' }),
});
```

---

## 七、约定

| 项 | 约定 |
|---|---|
| 页面位置 | 全部放 `pages/`，用相对路径引用 `/assets/app.css` |
| 画布根节点 | 页面根用 `.canvas`（桌面）或 `.canvas-mobile`（移动端） |
| 页面命名 | `pages/xxx.html` 与清单里的 `file` 一致 |
| 间距 | **页面默认不加任何间距**；未经要求不主动加 `p-*` / `gap-*` / `space-y-*`，需要时按需求显式添加 |
| 样式来源 | 页面只用 Tailwind 类；播放器专属样式写 `assets/player.css` |
| 图片 | 放 `pages/assets/` 或用外部链接，按需在 `@source` 中补充扫描范围 |
| 提交前 | 跑一次 `bun run build:css`，确认产物正常 |

---

## 八、版本管理

仓库已初始化（分支 `main`）。

**不纳入版本控制**：`.AI/`（本地工作记忆）、`.data/`（运行时全局变量）、`node_modules/`、`assets/app.css`（Tailwind 构建产物）、`.env`、日志、编辑器配置、系统文件。

```bash
git status
git add -A && git commit -m "..."
```
