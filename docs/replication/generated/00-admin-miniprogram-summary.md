# 管理端 / 小程序端 模块与字段总览（代码视角）

> 本总览只做索引与对照，不新增设计。详细证据见各分册。

| 端 | 模块数 | 页面数 | 接口数 | 字段来源 |
|---|---:|---:|---:|---|
| 管理端 admin | 6 | 101（其中菜单可见 68） | 377 | router.config.js + pages/**/index.jsx + services/*.js + 后端 controller |
| 小程序端 miniprogram | 6 | 68 | 77 | app.config.js + pages/**/*.jsx + server/** |

## 管理端模块

- **概览**（id=298, weight=80）
- **交易**（id=94, weight=70）
- **客户**（id=54, weight=40）
- **营销**（id=43, weight=30）
- **报表**（id=277, weight=29）
- **设置 **（id=60, weight=28）

详细菜单树与字段：[01-modules-and-menus.md](./01-modules-and-menus.md) · [02-field-dictionary.md](./02-field-dictionary.md)

## 小程序端模块

- **主包**（7 页）
- **Login**（2 页）
- **Shop**（22 页）
- **User**（18 页）
- **Order**（18 页）
- **index**（1 页）

详细页面与字段：[05-miniprogram-modules-and-fields.md](./05-miniprogram-modules-and-fields.md)

## 两端共用字段口径

以下字段在两端重复出现，复刻时必须保持同名同义（不得由大模型重命名）：

`- mobile / username / campusId / campusName / orderSn / payFee / realPayFee / totalFee / goodsStatus / status / createTime / payTime / verifyTime / rechargeMoney / couponCode / receiptNo / userId / adminId / roleIdentityList / buttonList / accessList`

## 代码定位

- 管理端入口：`omni-synth-frontend/admin/config/router.config.js`
- 管理端字段：`omni-synth-frontend/admin/src/pages/**/index.jsx` 的 `getColumns`
- 管理端接口：`omni-synth-frontend/admin/src/services/*.js`
- 小程序入口：`omni-synth-frontend/miniprogram/src/app.config.js`
- 小程序字段：`omni-synth-frontend/miniprogram/src/pages/**/*.jsx`
- 小程序接口：`omni-synth-frontend/miniprogram/src/server/**/*.js`
- 后端控制器：`omni-synth-server/**/controller/**/*.java`
