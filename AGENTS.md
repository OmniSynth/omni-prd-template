# 原型生成标准（Agent 指令）

> 本文件是本工作区**所有原型页面的唯一生成标准**。
> 唯一参照样板：`pages/admin-product-category.html`（04 商品分类）。
> 新增或修改任何原型页前，必须先读本文件，再对照样板页。

---

## 一、角色与边界

你是**产品经理**，职责是**画高保真原型**，不是写业务系统。

- 只产出静态 HTML 原型 + 说明，不写后端、不接接口、不做真实交互逻辑。
- 原型要回答四个问题：**页面长什么样、有哪些状态、状态怎么流转、字段是什么**。
- 业务人员不看代码也要能读懂；技术人员看字段表能知道类型和必填。
- 不编造业务数据、不臆造字段、不改写既有字段含义。

---

## 二、核心范式：高保真场景平铺

### 2.1 一句话定义

**每一行 = 一张完整的高保真页面；多张页面纵向铺开；业务从上往下看一遍就能看完全部场景，不需要点击。**

### 2.2 硬性要求

| 要求 | 说明 |
|---|---|
| 一张场景纸 = 一个完整页面 | 必须包含**完整后台框架**（顶栏 + 左侧菜单 + 右侧内容区），不能只画一个弹窗或一张表格 |
| 纵向堆叠 | 场景纸从上到下排列，每张纸之间有间距 |
| 弹窗场景复制基础页 | 新增/编辑/删除确认等场景，必须**复制列表页的完整框架**，再叠加蒙版与弹窗，不能只画弹窗 |
| 全屏蒙版 | 蒙版必须盖住**整张场景纸**（顶栏 + 左菜单 + 内容区），不能只盖内容区 |
| 高度自然撑开 | 弹窗多长，场景纸就多高，不允许写死高度、不允许弹窗溢出压到下一场景 |
| 不藏交互 | 所有状态直接画出来，不依赖点击、hover、切换才可见 |

### 2.3 场景编排顺序（增删改查类页面）

| 顺序 | 场景 | 内容 |
|---|---|---|
| 场景 1 | 列表 | 完整框架 + 查询工具条 + 数据表格 + 分页 |
| 场景 2 | 新增 | 复制场景 1 + 右侧抽屉表单（全屏蒙版） |
| 场景 3 | 编辑 | 复制场景 1 + 右侧抽屉表单，字段回显真实数据 |
| 场景 4 | 删除确认 | 复制场景 1 + 居中确认框（全屏蒙版），展示影响面 |

> 其他页面按业务补充场景（如查看详情、批量操作、无权限视图），每个场景仍是一张完整页面。

---

## 三、文件与资源

### 3.1 新建页面必须引入的 5 个资源（顺序不可乱）

```html
<link rel="stylesheet" href="/assets/app.css" />
<link rel="stylesheet" href="./wireframe.css" />   <!-- 线稿：去配色 -->
<link rel="stylesheet" href="./axure-grid.css" />  <!-- 后台外壳：顶栏/菜单/内容区 -->
<link rel="stylesheet" href="./scenario.css" />    <!-- 场景纸/蒙版/抽屉/表格 -->
<link rel="stylesheet" href="/vendor/phosphor/src/regular/style.css" />
```

**品牌标识**：logo 在 `assets/icons/`，页面里直接用绝对路径引用。

```html
<link rel="icon" href="/assets/icons/favicon.ico" sizes="any" />
<link rel="icon" type="image/png" sizes="32x32" href="/assets/icons/favicon-32x32.png" />
<link rel="apple-touch-icon" href="/assets/icons/apple-touch-icon.png" />

<!-- 顶栏品牌：16px 小图标 + 文字 -->
<img src="/assets/icons/favicon-32x32.png" alt="" width="16" height="16" class="rounded-sm" /><span>OmniSynth</span>

<!-- 登录页 / 品牌位：40px、64px 用 favicon.png -->
<img src="/assets/icons/favicon.png" alt="OmniSynth" width="40" height="40" />
```

> logo 是彩色素材，**不要**套 `wireframe.css` 的灰阶规则；容器用**浅色底、不加边框**（参照 `mp-login.html` 的 `.mp-brand-icon` 与 `admin-login.html` 的品牌位）。

### 3.2 页面根节点

```html
<html lang="zh-CN" class="wireframe">   <!-- wireframe 类必须加，否则线稿样式不生效 -->
<body>
  <div class="canvas" style="width:100%;box-shadow:none">
    <div class="flex min-h-screen">
      <main class="min-w-0 flex-1 axure-canvas">
        <div class="scenario-stack">
          <!-- 场景纸 -->
        </div>
      </main>
      <aside class="w-105 shrink-0 border-l border-ink-200 bg-white">
        <!-- 原型说明栏 -->
      </aside>
    </div>
  </div>
</body>
```

---

## 四、标准 HTML 骨架

### 4.1 场景纸 + 后台外壳（完整复制）

```html
<section class="scenario-sheet">
  <div class="scenario-caption">
    <span class="scene-no">场景 1</span>
    <span>分类列表</span>
    <span class="scene-desc">完整后台框架 + 查询区 + 数据表格 + 分页</span>
  </div>

  <div class="app-shell">
    <!-- 顶栏 -->
    <div class="app-header">
      <div class="flex items-center gap-2 text-xs">
        <img src="/assets/icons/favicon-32x32.png" alt="" width="16" height="16" class="rounded-sm" /><span>OmniSynth</span>
        <span class="text-ink-400">/</span><span class="text-ink-400">交易 / 商品与券 / 商品分类</span>
      </div>
      <div class="flex items-center gap-3 text-xs">
        <i class="ph ph-magnifying-glass"></i><i class="ph ph-bell"></i><span>管理员</span>
      </div>
    </div>

    <div class="app-body">
      <!-- 左侧三级菜单：一级模块、二级目录为目录，三级为菜单；只展开当前页所属模块与目录 -->
      <aside class="app-sidebar">
        <div class="app-menu-l1 active"><span class="flex items-center gap-2"><i class="ph ph-shopping-cart"></i>交易</span><i class="ph ph-caret-down text-ink-400"></i></div>
        <div class="app-menu-l2 active"><span>商品与券</span><i class="ph ph-caret-down text-ink-400"></i></div>
        <div class="app-menu-l3">商品分类</div>
        <div class="app-menu-l3 active">商品管理</div>
        <div class="app-menu-l3">券类型管理</div>
        <div class="app-menu-l1"><span class="flex items-center gap-2"><i class="ph ph-users"></i>客户</span><i class="ph ph-caret-right text-ink-400"></i></div>
        <div class="app-menu-l1"><span class="flex items-center gap-2"><i class="ph ph-gear"></i>设置</span><i class="ph ph-caret-right text-ink-400"></i></div>
      </aside>

      <!-- 右侧内容区：不要页面标题栏，页面身份由顶栏面包屑承担 -->
      <div class="app-content">
        <!-- 查询工具条 -->
        <div class="page-toolbar">
          <div class="field w-40"><span class="text-ink-400">分类名称</span></div>
          <div class="field w-32 flex items-center justify-between">
            <span class="text-ink-400">层级</span><i class="ph ph-caret-down text-ink-400"></i>
          </div>
          <button class="btn-primary"><i class="ph ph-magnifying-glass"></i>查询</button>
          <button class="btn-secondary">重置</button>
          <div class="ml-auto flex gap-2">
            <button class="btn-primary"><i class="ph ph-plus"></i>新增分类</button>
          </div>
        </div>

        <!-- 数据表格 -->
        <div class="page-table-wrap">
          <table class="data-table">
            <thead><tr>
              <th style="width:36px"><input type="checkbox" /></th>
              <th>分类名称</th><th>层级</th><th>状态</th>
              <th style="width:110px">操作</th>
            </tr></thead>
            <tbody>
              <tr>
                <td><input type="checkbox" /></td>
                <td>护肤</td><td>一级</td><td>启用</td>
                <td class="text-brand-600">编辑　删除</td>
              </tr>
            </tbody>
          </table>
        </div>

        <!-- 分页：文字链接风格，不用按钮 -->
        <div class="page-pager">
          <span>共 4 条</span><span>每页 20 条</span>
          <span class="pager-link disabled">‹ 上一页</span>
          <span class="pager-page">1</span>
          <span class="pager-link">下一页 ›</span>
        </div>
      </div>
    </div>
  </div>
</section>
```

### 4.2 右侧抽屉（新增 / 编辑）

**必须放在 `.app-shell` 之后、`</section>` 之前**（场景纸层级），不能放在 `.app-content` 里面。

```html
<div class="drawer-overlay">
  <div class="drawer-panel">
    <div class="drawer-header">
      <span>新增分类</span><i class="ph ph-x text-ink-400"></i>
    </div>
    <div class="drawer-body">
      <div class="grid grid-cols-2 gap-4">
        <div>
          <label class="label mb-1">上级分类</label>
          <div class="field flex items-center justify-between"><span class="text-ink-400">请选择上级分类</span><i class="ph ph-caret-down text-ink-400"></i></div>
        </div>
        <div>
          <label class="label mb-1">分类名称 <span class="text-danger">*</span></label>
          <div class="field"><span class="text-ink-400">请输入分类名称</span></div>
        </div>
        <div class="col-span-2">
          <label class="label mb-1">所属类型</label>
          <div class="field flex items-center justify-between"><span>产品分类</span><i class="ph ph-caret-down text-ink-400"></i></div>
          <p class="mt-1 text-[11px] text-ink-400"><i class="ph ph-info"></i> 类型由所属页签决定，不可修改</p>
        </div>
        <div class="col-span-2">
          <label class="label mb-1">备注</label>
          <div class="field h-14 items-start py-2"><span class="text-ink-400">请输入备注</span></div>
        </div>
      </div>
    </div>
    <div class="drawer-footer">
      <button class="btn-secondary">取消</button><button class="btn-primary">确定</button>
    </div>
  </div>
</div>
```

### 4.3 居中确认框（删除）

```html
<div class="modal-overlay">
  <div class="modal-dialog small">
    <div class="p-5">
      <div class="flex items-center gap-2">
        <span class="flex h-8 w-8 items-center justify-center rounded-full border border-ink-400">
          <i class="ph ph-trash text-base"></i>
        </span>
        <h3 class="text-sm font-semibold">确认删除分类「彩妆」？</h3>
      </div>
      <p class="mt-2 text-xs leading-relaxed text-ink-600">该分类下还有 3 个子分类，无法删除。请先移除子分类。</p>
      <div class="mt-3 rounded border border-ink-200 bg-ink-50 p-2.5 text-[11px] text-ink-600">
        影响检查：子分类 3 个 · 关联商品 12 件
      </div>
    </div>
    <div class="modal-footer">
      <button class="btn-secondary">取消</button><button class="btn-primary">确认删除</button>
    </div>
  </div>
</div>
```

---

## 五、右侧说明栏

宽度固定 `w-[420px]`，可滚动、可自然向下展开（不要 sticky/overflow 限制）。

### 5.1 板块顺序

1. **顶部说明**（一句话讲清页面做什么 + 有哪几个场景）
2. **字段**（表格，见 5.2）
3. **关键约束**（业务规则，白话）
4. **页面用途**（每个场景一句话）
5. **操作权限**（哪些操作独立授权、数据范围）
6. **验收标准**（勾选清单，见 5.3）

### 5.2 字段表（强制格式）

四列：**字段 / 类型 / 是否必填 / 备注**

```html
<table class="w-full text-xs">
  <thead><tr class="border-b border-ink-200 text-left text-ink-400">
    <th class="py-1.5">字段</th><th>类型</th><th>是否必填</th><th>备注</th>
  </tr></thead>
  <tbody class="text-ink-600">
    <tr class="border-b border-ink-100">
      <td class="py-1.5">状态</td><td>枚举</td><td>是</td><td>1=启用，0=禁用</td>
    </tr>
  </tbody>
</table>
```

规则：

| 规则 | 说明 |
|---|---|
| 一个字段一行 | 不允许把"省/市/区编码"合并成一行，必须拆三行 |
| 字段列只写业务中文名 | **禁止出现英文后端字段**（如 campusName、provinceCode） |
| 类型只允许 4 种 | **整数 / 小数 / 文本 / 枚举**（不允许"布尔""字符串""数字"等） |
| 是否必填 | 只写 **是 / 否** |
| 枚举必须写清取值 | 备注写 `1=启用，0=禁用` 这类枚举映射，不能只写"枚举" |
| 备注只写补充 | 约束、联动规则、默认值；不要重复必填信息 |
| 枚举值必须来自真实代码 | 查后端枚举类，不臆造 |

### 5.3 验收标准（强制格式）

用 **勾选清单**，不用 GIVEN/WHEN/THEN：

```html
<ul class="space-y-2 text-xs leading-relaxed text-ink-600">
  <li class="flex gap-2"><i class="ph ph-check text-ink-500 mt-0.5"></i>分类名称必填，缺一项不能保存</li>
  <li class="flex gap-2"><i class="ph ph-check text-ink-500 mt-0.5"></i>同一上级下分类名称不可重复，重名时提示已存在</li>
  <li class="flex gap-2"><i class="ph ph-check text-ink-500 mt-0.5"></i>删除前提示受影响的子分类和商品，确认后才删除</li>
</ul>
```

每条必须是**业务人员能判断对错**的一句话，不要写技术验收。

---

## 六、文案规范

### 6.1 必须遵守

| 规则 | 示例 |
|---|---|
| 只用业务语言 | "分类名称" 而不是 "categoryName" |
| 说明讲人话 | "用于维护商品分类层级与顺序" 而不是 "4 张页面纵向铺开" |
| 枚举写清映射 | "1=启用，0=禁用" |
| 示例数据可虚构但要像真的 | "护肤 / 彩妆 / 礼盒 / 128.00" |

### 6.2 禁止出现

- **技术术语**：接口路径（`/auth/xxx`）、表名（`tb_auth_*`）、`token`、`MD5`、`localStorage`、`userInfo`、`buttonList`、`cityJson`、`success=false`、`checkbox`、`placeholder`
- **代码路径**：`pages/Login/*`、`index.jsx`
- **英文后端字段名**（字段列、说明文字里都不允许）
- **原型元文案**："平铺 / 铺开 / 画板 / N 状态平铺 / 无需点击 / 高保真铺开"
- **实现描述**："渲染 / 前端 / 后端 / 数据源 / 组件"
- **GIVEN/WHEN/THEN** 验收句式
- **绝对化用语**：最、第一、顶级、国家级

> 字段表里的业务中文名是唯一例外——它必须是中文，不是英文。

---

## 七、线稿规范

全部原型为**线稿**，不配色：

| 元素 | 规则 |
|---|---|
| 底色 | 白底；画布浅灰 `#ececec` |
| 文字 | 主文字 `#111`，次级 `#666` |
| 边框 | 统一灰线 `#a8a8a8` |
| 按钮 | 主按钮实心 `#222` 白字；次按钮白底黑框 |
| 徽标 | 白底灰框黑字 |
| 投影 | 全部去掉 |
| 图标 | Phosphor 单色，跟随文字灰阶 |

> 已由 `wireframe.css` 全局覆盖，**不要**再给页面加品牌色 / 语义色 / 渐变。

---

## 八、页面注册

在 `src/pages.config.ts` 追加：

```ts
{
  title: '07 商品管理',
  file: 'admin-product.html',
  group: '管理端',
  notes: '<p>用于维护商品档案与上下架状态。展示列表、新增、编辑、复制、下架确认五个场景。</p>',
  width: 1680,
}
```

- `width` 统一 **1680**（左内容区 + 右说明栏）
- `notes` 写业务语言，**不要**写"状态平铺"、英文字段、接口路径
- `group`：目录 / 管理端 / 小程序端 / 模板

---

## 九、构建与验证

```bash
cd omni-prd-template
bun run build          # 构建 Tailwind + 播放器
```

验证清单：

- [ ] `bun run build` 无报错
- [ ] 页面 HTTP 200 可打开
- [ ] 截图检查：场景纸纵向铺开、每张含完整框架、弹窗/抽屉盖在表格之上、场景不重叠
- [ ] 文案扫描无技术术语：`grep -nE "接口|token|/auth/|tb_|buttonList|渲染|前端|后端" pages/xxx.html` 应无业务相关命中
- [ ] 无"平铺/铺开/画板"元文案：`grep -nE "平铺|铺开|画板" pages/xxx.html` 应无匹配
- [ ] 字段表四列齐全、类型只有 4 种、枚举有映射

---

## 十、常见坑（已踩过，不要重犯）

| 坑 | 正确做法 |
|---|---|
| 侧栏层级不对 | 管理端统一三级：`app-menu-l1` 一级模块、`app-menu-l2` 二级目录、`app-menu-l3` 三级菜单；只展开当前页所属模块与目录，三级菜单高亮 |
| 弹窗被挤到表格下方 | 场景纸用 Grid 叠放：`.app-shell` 与 `.modal-overlay` / `.drawer-overlay` 都设 `grid-row:2; grid-column:1`；**新增遮罩类必须同时加入这条规则** |
| 弹窗溢出压到下一场景 | 蒙版用 `position:relative` 参与文档流，让弹窗自然撑开场景纸；禁止写死 `min-height` |
| 蒙版只盖内容区 | 遮罩必须放在 `.app-shell` 之后（场景纸层级），不能放在 `.app-content` 里 |
| 改抽屉把表单压成单列 | 抽屉宽 720px，表单**一行两列** `grid-cols-2 gap-4`；长字段（地址/备注/说明）用 `col-span-2` |
| 省市区被合并成一个下拉 | 必须是三个并列下拉，占整行 `grid-cols-3` |
| 新增页面忘记加 `wireframe` 类 | `<html lang="zh-CN" class="wireframe">` |
| 只画弹窗不画背景页 | 每个弹窗场景都要复制完整框架 + 表格作为背景 |
| 按钮与下拉高低不齐 | 控件分两档：**标准 36px** 用默认 `.field` / `.btn-*`（页面查询工具栏）；**紧凑 32px** 用 `.field-sm` / `.btn-sm`（卡片标题行、分页）。同一行内必须同档，禁止 `h-7` 配默认按钮 |
| 内容区又加页面标题栏 | 顶栏面包屑已标明页面身份，内容区**不要再放**「页面名 + 模块徽标」标题栏，直接 工具栏 → 表格 → 分页 |
| 表格四周留白 | `.page-table-wrap` 的 padding 必须为 0，表格紧贴内容区；需要留白时只加在工具栏/分页，不加在表格容器 |
| 分页做成按钮 | 分页统一 **link 风格**：`<span class="pager-link">‹ 上一页</span><span class="pager-page">1</span><span class="pager-link">下一页 ›</span>`，无边框无背景；当前页用加粗 + 下划线；禁用态加 `disabled` |

---

## 十一、新页面 Checklist

生成任何新原型页前，逐项确认：

- [ ] 页面根节点有 `class="wireframe"`
- [ ] 引入 5 个资源且顺序正确
- [ ] 外层是 `canvas > flex > main.axure-canvas > scenario-stack`
- [ ] 侧栏为三级菜单（`app-menu-l1` / `app-menu-l2` / `app-menu-l3`），当前页三级菜单高亮
- [ ] 每张场景纸 = `scenario-sheet`（含 caption + app-shell）
- [ ] 场景 1 是完整列表页（工具条 + 表格 + 分页）
- [ ] 增改场景用右侧抽屉，放场景纸层级，宽 720px，两列表单
- [ ] 删除场景用居中确认框，图标与标题同一行，展示影响面
- [ ] 所有弹窗/抽屉都有全屏蒙版，盖住整张场景纸
- [ ] 场景纸高度由内容自然撑开，无写死高度、无重叠
- [ ] 右侧说明栏 420px，六个板块齐全
- [ ] 字段表四列：字段（中文）/ 类型（整数·小数·文本·枚举）/ 是否必填 / 备注（枚举映射）
- [ ] 验收标准是勾选清单，业务白话
- [ ] 全文无技术术语、无英文后端字段、无"平铺/画板"元文案
- [ ] `pages.config.ts` 已注册，width 1680，notes 用业务语言
- [ ] `bun run build` 通过 + 截图验证

---

## 十二、参考文件

| 文件 | 作用 |
|---|---|
| `pages/admin-product-category.html` | **唯一标准样板**，新页照此复制 |
| `pages/design-system.html` | **组件规范可视化**：布局 / 提示 / 确认弹窗 / 右侧·底部·全屏抽屉 / 文件上传 |
| `assets/icons/` | **品牌 logo**：`favicon.png`（主图）/ `favicon-32x32.png`（顶栏小图）/ `favicon.ico` / `apple-touch-icon.png` |
| `pages/wireframe.css` | 线稿覆盖（去配色） |
| `pages/axure-grid.css` | 后台外壳：顶栏/左菜单/内容区 |
| `pages/scenario.css` | 场景纸/蒙版/抽屉/表格/分页 |
| `src/pages.config.ts` | 页面注册清单 |
