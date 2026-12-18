# 原生复刻整理包（管理端 + 小程序端）

> 本文档位于本项目 `docs/replication/` 目录下。
> 被整理的源码仓库默认取**项目同级目录** `../omni-synth-studio/`（可用环境变量 `OMNI_SYNTH_STUDIO_ROOT` 覆盖），生成脚本从该仓库读取代码、把结果写回本文档目录。

本目录是「对已有系统做原生复刻」的**事实清单**，不是新原型设计。

原则：

1. 菜单、按钮、角色身份来自线上登录态实测，不根据历史文档猜测。
2. 字段名来自三处证据：线上接口返回体、前端列定义、后端控制器/DTO；**不改字段名**。
3. 布局与偏好沿用现有系统实现（菜单位置、折叠、列自定义），见
   [`../../../omni-synth-studio/docs/manuals/admin-menu-and-page-fields.md`](../../../omni-synth-studio/docs/manuals/admin-menu-and-page-fields.md)。
4. 本次只做只读抓取与代码盘点；没有写数据库、没有改业务代码、没有保存账号密码/token 到仓库。

---

## 目录说明

| 路径 | 内容 |
|---|---|
| `evidence/menu.json` | 线上 `GET /auth/listLoginAdminAccess` 登录态快照（6 个顶层模块、68 个页面节点、13 个按钮权限、3 个角色身份） |
| `evidence/live-fields.json` | 145 个只读列表接口的字段结构抽样；63 个成功返回，只记录字段名，不含业务数据 |
| `generated/00-admin-miniprogram-summary.md` | 管理端 / 小程序端模块与字段总览（代码视角） |
| `generated/01-modules-and-menus.md` | 管理端功能模块、完整菜单树、路由与 `pageFieldType` 对照 |
| `generated/02-field-dictionary.md` | 管理端字段字典：前端列、线上接口字段、后端类型 |
| `generated/03-api-inventory.md` | 管理端 377 个 service 方法与接口清单；标注后端控制器匹配情况 |
| `generated/04-code-map.md` | 管理端 URL → 前端组件 → 页面目录 → 接口 → 后端控制器 |
| `generated/05-miniprogram-modules-and-fields.md` | 小程序端模块、68 个页面、字段与 77 个接口（**纯代码静态整理**） |
| `generated/*.json` | 机器可读版本，便于后续脚本消费或生成代码 |
| `../../scripts/export_replication_inventory.py` | 离线再生成脚本（只读本地代码与证据快照） |

> 本轮按「主要读代码」补充了小程序端整理：`05-miniprogram-modules-and-fields.md` 完全来自 `app.config.js`、`pages/**/*.jsx`、`server/**/*.js`，未做线上抓取。管理端字段主要在 `02-field-dictionary.md`，其中也保留线上接口字段作为交叉验证。

重新生成：

```bash
python3 scripts/export_replication_inventory.py
```

---

## 已确认的技术栈（复刻必须对齐）

### 管理后台前端

- Umi 3.5.43 + React 16.8 + Ant Design 4.21 + ProLayout / ProTable
- 路由：hash 模式，静态注册在 `omni-synth-frontend/admin/config/router.config.js`
- 请求签名：`src/utils/utils.js` 的 `encrypt()`；参数按 key 排序，拼接 `auth_time_stamp`、`auth_nonce`、`auth_secret_key` 后整串转小写做 MD5，得到 `auth_sign`
- 登录：`POST /auth/loginByPassword`，密码先前端 MD5，再参与签名
- 列偏好：`tb_admin_page_field_config`，`pageFieldType` 全局唯一；本地缓存 + 服务端配置
- Node 版本约束：`>=18 <19`（见 `admin/package.json`）

### 后端

- Java + Spring Boot，Maven 多模块，根目录 `omni-synth-server/`
- 控制器主要在 `xiaoke-project-template-application-business/.../controller/`
- 类级 `@RequestMapping` 带 `/xiaoke/project/template` 前缀；前端 services 路径不含该前缀
- 数据库/缓存：MySQL + Redis（部署脚本与迁移 SQL 在 `scripts/`、`docs/sql/`）

### 小程序

- Taro 项目在 `omni-synth-frontend/miniprogram/`，本次范围仅管理后台；若要整体复刻，字段命名应与本清单保持一致。

---

## 使用 WorkBuddy 需要什么

### 必须的技术能力

| 事项 | 说明 |
|---|---|
| Node 18.x | 前端要求 `>=18 <19`，高版本 Node 需 `NODE_OPTIONS=--openssl-legacy-provider` |
| JDK + Maven | 后端 Spring Boot 多模块构建 |
| MySQL / Redis | 若复刻到可运行状态，需要库表结构与缓存；当前清单未直接读库 |
| HTTP 签名复现 | 复刻接口调用必须复现 `auth_sign` 规则，否则网关会返回“系统错误” |
| 只读线上核对 | 需要能登录线上后台核对菜单/字段；本次已用签名请求完成，凭据不落盘 |

### 建议启用的 Skills

| Skill | 用途 | 当前阶段是否必需 |
|---|---|---|
| `workbuddy-browser-use` / 计算机控制 | 需要截图核对真实页面布局、按钮位置、抽屉/弹窗交互时 | 布局 1:1 复刻阶段必需；当前字段整理阶段未用 |
| `workbuddy-office-routing` + `workbuddy-docx` | 若要把本清单导出为 Word 手册 | 可选 |
| `workbuddy-sheetagent` | 若要把字段字典落成 Excel 台账 | 可选 |
| `cloud-service` | 若复刻系统需要数据库、登录、文件存储或免密钥大模型 | 进入实现阶段再启用 |
| `发布为应用` | 本地前端/后端跑通后生成可访问链接 | 验收阶段 |
| `library` | 把整理包沉淀为团队知识库 | 可选 |

> 当前会话未检测到已安装的浏览器 Connector；若后续要做页面级视觉复刻，需要先在设置中启用浏览器控制能力。

### 建议的 MCP

| MCP | 用途 | 状态 |
|---|---|---|
| MySQL / 数据库 MCP | 直接导出 `tb_auth_access`、`tb_admin_page_field_config` 及业务表 DDL，补齐字段类型/长度/索引 | 未配置；目前用代码 + 线上接口交叉验证替代 |
| Playwright / Browser MCP | 自动登录后逐页截图、抓取 DOM、导出真实列头与筛选项 | 未配置；可用浏览器控制 Skill 替代 |
| 无需额外 MCP 的部分 | 本次文档整理完全基于本地代码 + 已保存的线上证据快照 | 已完成 |

---

## 已知边界与风险

- `evidence/live-fields.json` 中 82 个接口调用失败，原因主要是：需要额外业务参数、接口已下线、或前端 service 属于历史遗留（后端当前仓库已无对应控制器）。这些接口在 `03-api-inventory.md` 中标记为后端未匹配，复刻前需逐项确认范围。
- 线上菜单是**当前账号角色可见**的菜单；其他角色（如 `finance`、`storeManager`）可见项可能不同，需要换角色再抓一份快照。
- 字段字典的「前端列」是从 `getColumns` 静态提取；条件列（`show:`）与详情页/表单字段需结合页面文件人工复核。
- 若要 1:1 复刻布局，必须补充页面截图或浏览器逐页核对；本清单只整理结构，不替代视觉稿。

---

## 下一步建议

1. 确认复刻范围：仅管理后台，还是含小程序。
2. 确认基线：直接 fork 现有 `omni-synth-studio` 代码库改，还是按清单重写。字段与菜单以本目录证据为准。
3. 如需要精确 DDL/字段类型，提供数据库连接或导出 SQL，再补一份 `05-database-schema.md`。
4. 如需要视觉 1:1，启用浏览器控制后逐页截图，补一份 `06-layout-screenshots.md`。
