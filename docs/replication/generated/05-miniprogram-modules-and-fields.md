# 小程序端功能模块与字段（代码静态整理）

> 证据全部来自代码：`omni-synth-frontend/miniprogram/src/app.config.js`、
> `src/pages/**`、`src/server/**`。未做线上抓取，不依赖截图。
> 字段为静态提取结果：JSX 中的 `item.xxx / detail.xxx / filter.xxx` 等取值、表单占位符与中文标签；
> 复刻时字段名以代码为准，中文文案以页面实际渲染为准。

## 一、技术栈与入口

- Taro 3.6.18 + React 18 + Redux + taro-ui；目标平台以微信小程序为主（也保留 H5/Alipay/QQ 等构建脚本）。
- 页面注册：`src/app.config.js`；主包页面、分包、tabBar 均在该文件。
- 请求封装：`src/utils/request.js`，接口集中在 `src/server/{common,home,login,notification,order,shop,user}`。
- 主包 7 页；分包 5 个共 61 页；tabBar 3 个。

## 二、tabBar（主入口）

| pagePath | 标题 |
|---|---|
| `pages/Home/MicroPage/index` | 首页 |
| `pages/Home/User/index` | 我的 |
| `pages/Home/WxPageInfo/index` | 工具 |

## 三、模块与页面

### 主包（7 页）

| 页面路径 | 标题 | 字段数 | 接口数 |
|---|---|---:|---:|
| `pages/Home/MicroPage/index` |  | 5 | 0 |
| `pages/Home/User/index` | 我的 | 11 | 0 |
| `pages/Home/Information/index` | 编辑资料 | 3 | 0 |
| `pages/Home/redirect/index` | 重定向 | 0 | 0 |
| `pages/Home/MessageList/index` | 消息 | 1 | 1 |
| `pages/Home/QuestionCenter/index` | 答疑中心 | 4 | 1 |
| `pages/Home/WxPageInfo/index` |  | 5 | 0 |

### Login（2 页）

| 页面路径 | 标题 | 字段数 | 接口数 |
|---|---|---:|---:|
| `pages/Login/LoginMobile/index` |  | 0 | 0 |
| `pages/Login/LoginSelect/index` |  | 0 | 0 |

### Shop（22 页）

| 页面路径 | 标题 | 字段数 | 接口数 |
|---|---|---:|---:|
| `pages/Shop/CollectWps/index` | 问卷调查 | 9 | 1 |
| `pages/Shop/SetAddressBook/index` | 设置地址 | 0 | 0 |
| `pages/Shop/WxPageInfo/index` |  | 5 | 0 |
| `pages/Shop/PayShopDetail/index` | 详情 | 1 | 1 |
| `pages/Shop/ShopDetail/index` | 商品详情 | 7 | 3 |
| `pages/Shop/FormList/index` | 表单列表 | 0 | 0 |
| `pages/Shop/SearchList/index` | 搜索商品 | 5 | 1 |
| `pages/Shop/ShopList/index` | 商品列表 | 1 | 0 |
| `pages/Shop/RenderLink/index` | 浏览 | 2 | 0 |
| `pages/Shop/WebView/index` |  | 0 | 0 |
| `pages/Shop/PrizeList/index` | 奖品列表 | 3 | 2 |
| `pages/Shop/MutualAll/index` | 全部评论 | 5 | 2 |
| `pages/Shop/MutualAsk/index` | 回答 | 0 | 0 |
| `pages/Shop/MutualDetail/index` |  | 4 | 2 |
| `pages/Shop/MutualQuestion/index` | 发布帖子 | 1 | 2 |
| `pages/Shop/MyMutuaList/index` | 我的互助 | 4 | 1 |
| `pages/Shop/FormDemo/index` | 录入发票 | 3 | 0 |
| `pages/Shop/teachDetail/index` | 预约详情 | 2 | 0 |
| `pages/Shop/Calendar/index` | 在线日历 | 2 | 0 |
| `pages/Shop/ServiceList/index` | 学习 | 2 | 1 |
| `pages/Shop/RedMessage/index` | 详情 | 7 | 2 |
| `pages/Shop/VideoLook/index` | 视频详情 | 0 | 1 |

### User（18 页）

| 页面路径 | 标题 | 字段数 | 接口数 |
|---|---|---:|---:|
| `pages/User/ShareCode/index` | 我的邀请码 | 0 | 0 |
| `pages/User/MyMutuaList/index` | 我的互助 | 4 | 1 |
| `pages/User/MyCollect/index` | 我的收藏 | 3 | 1 |
| `pages/User/QaRecord/index` | 线上答疑 | 1 | 0 |
| `pages/User/AddressBookList/index` | 地址列表 | 1 | 0 |
| `pages/User/SelectedCourses/index` | 待选课程 | 2 | 2 |
| `pages/User/Course/index` | 我的课程 | 1 | 0 |
| `pages/User/WorkList/index` |  | 6 | 4 |
| `pages/User/Active/index` | 我的助学金申请 | 3 | 2 |
| `pages/User/ActiveJoin/index` | 活动 | 3 | 2 |
| `pages/User/CollectList/index` | 商品收藏 | 6 | 1 |
| `pages/User/ScheduleList/index` | 我的排班 | 26 | 3 |
| `pages/User/ScheduleSearch/index` | 排班搜索 | 35 | 4 |
| `pages/User/RechargeRecord/index` | 我的充值金 | 5 | 1 |
| `pages/User/CouponList/index` | 我的优惠券 | 3 | 1 |
| `pages/User/CustomerList/index` | 客户列表 | 8 | 1 |
| `pages/User/CustomerEdit/index` | 修改信息 | 3 | 2 |
| `pages/User/CustomerCreate/index` | 录入用户 | 6 | 3 |

### Order（18 页）

| 页面路径 | 标题 | 字段数 | 接口数 |
|---|---|---:|---:|
| `pages/Order/OrderList/index` | 订单列表 | 4 | 2 |
| `pages/Order/OrderDetails/index` | 订单详情 | 1 | 3 |
| `pages/Order/PayOrder/index` | 确认订单 | 5 | 4 |
| `pages/Order/OrderWeex/index` | 微信支付 | 0 | 0 |
| `pages/Order/OrderUserList/index` | 预约记录 | 29 | 5 |
| `pages/Order/OrderCheckCenter/index` | 订单审核 | 38 | 3 |
| `pages/Order/OrderCouponGrant/index` | 发放优惠券 | 8 | 3 |
| `pages/Order/OrderRechargeEntry/index` | 录入充值金 | 8 | 1 |
| `pages/Order/OrderEnterEntry/index` | 录入订单 | 43 | 3 |
| `pages/Order/OrderReviewEntry/index` | 订单评价 | 1 | 3 |
| `pages/Order/OrderCampusCheck/index` | 门店订单审核 | 35 | 1 |
| `pages/Order/RechargeCampusCheck/index` | 门店充值金审核 | 15 | 1 |
| `pages/Order/CouponCampusCheck/index` | 门店优惠券审核 | 14 | 1 |
| `pages/Order/OrderEnterGoodsSelect/index` | 选择商品 | 12 | 0 |
| `pages/Order/OrderReserveList/index` | 预约列表 | 27 | 4 |
| `pages/Order/OrderRemindList/index` | 订单未认领跟进 | 4 | 1 |
| `pages/Order/OrderResever/index` | 预约 | 18 | 3 |
| `pages/Order/OrderPersonal/index` | 私教课预约 | 21 | 5 |

### index（1 页）

| 页面路径 | 标题 | 字段数 | 接口数 |
|---|---|---:|---:|
| `pages/index/redirect/index` | 重定向 | 0 | 0 |

## 四、业务功能归类（按页面标题/路径归并，便于阅读）

| 业务功能 | 代表页面 |
|---|---|
| 首页与工具 | `pages/Home/MicroPage`、`pages/Home/WxPageInfo`、`pages/Home/MessageList`、`pages/Home/QuestionCenter` |
| 登录 | `pages/Login/LoginMobile`、`pages/Login/LoginSelect` |
| 商品与商城 | `ShopDetail`、`ShopList`、`SearchList`、`PayShopDetail`、`ServiceList`、`PrizeList`、`RedMessage`、`VideoLook` |
| 互助 / 帖子 / 问答 | `MutualAll`、`MutualAsk`、`MutualDetail`、`MutualQuestion`、`MyMutuaList`、`QaRecord` |
| 课程 / 预约 / 排班 | `teachDetail`、`Calendar`、`Course`、`SelectedCourses`、`ScheduleList`、`ScheduleSearch`、`WorkList` |
| 订单与门店审核 | `pages/Order/*` 共 18 页（订单、充值、预约、优惠券、门店审核入口） |
| 我的资产与客户 | `RechargeRecord`、`CouponList`、`CustomerList`、`CustomerCreate`、`CustomerEdit`、`AddressBookList`、`MyCollect`、`CollectList`、`ShareCode`、`Active`、`ActiveJoin` |
| 表单 / 问卷 / 外链 | `CollectWps`、`FormList`、`FormDemo`、`WebView`、`RenderLink` |

> 该归类只为阅读索引；页面归属仍以 `app.config.js` 的 main/subPackages 为准。

## 五、逐页字段与接口

### 主包

#### pages/Home/MicroPage/index — `pages/Home/MicroPage/index`

- 代码目录：`omni-synth-frontend/miniprogram/src/pages/Home/MicroPage`
- 字段：`fullScreen`、`goodsId`、`id`、`status`、`width`
- 文案/筛选项：播放；已结束；未开始；回放；免费

#### 我的 — `pages/Home/User/index`

- 代码目录：`omni-synth-frontend/miniprogram/src/pages/Home/User`
- 字段：`buttonList`、`code`、`icon`、`id`、`nickname`、`profile`、`token`、`unclaimedCount`、`unfollowedCount`、`userProfile`、`username`
- 文案/筛选项：查看资料；登录/注册；余额：；积分；我的排班；订单审核；预约列表；订单列表；订单未认领跟进；客户列表

#### 编辑资料 — `pages/Home/Information/index`

- 代码目录：`omni-synth-frontend/miniprogram/src/pages/Home/Information`
- 字段：`nickname`、`profile`、`userProfile`
- 文案/筛选项：更换头像；昵称；取消；请选择微信昵称；请输入昵称

#### 重定向 — `pages/Home/redirect/index`

- 代码目录：`omni-synth-frontend/miniprogram/src/pages/Home/redirect`
- 字段：该页未静态检出 `item.xxx` 类取值（多为纯展示/跳转页）。

#### 消息 — `pages/Home/MessageList/index`

- 代码目录：`omni-synth-frontend/miniprogram/src/pages/Home/MessageList`
- 字段：`page`
- 文案/筛选项：评论；详情；精选答疑；暑期游火爆，文旅企业收入却“令人意外”在下降？
- 接口：`GET /helpQa/listUserHelpQaMessage`

#### 答疑中心 — `pages/Home/QuestionCenter/index`

- 代码目录：`omni-synth-frontend/miniprogram/src/pages/Home/QuestionCenter`
- 字段：`cover`、`id`、`scheduleDate`、`subjectName`
- 文案/筛选项：学科答疑；答疑规则；发起答疑；自定义空状态；线下答疑课；待付款；预约；已预约；已取消；已约满；答疑中；不可约；答疑次数剩余；次，请购买答疑次数；25次答疑；原价￥30；原价8折；立即充值；暂不充值；选择你的疑问学科；英语；大学语文；取消；确定
- 接口：`GET /teach/subject/listSubjectForCustomer`

#### pages/Home/WxPageInfo/index — `pages/Home/WxPageInfo/index`

- 代码目录：`omni-synth-frontend/miniprogram/src/pages/Home/WxPageInfo`
- 字段：`fullScreen`、`goodsId`、`id`、`status`、`width`
- 文案/筛选项：播放；已结束；未开始；回放；免费

### Login

#### pages/Login/LoginMobile/index — `pages/Login/LoginMobile/index`

- 代码目录：`omni-synth-frontend/miniprogram/src/pages/Login/LoginMobile`
- 字段：该页未静态检出 `item.xxx` 类取值（多为纯展示/跳转页）。
- 文案/筛选项：登录；请输入手机号码；请输入手机验证码

#### pages/Login/LoginSelect/index — `pages/Login/LoginSelect/index`

- 代码目录：`omni-synth-frontend/miniprogram/src/pages/Login/LoginSelect`
- 字段：该页未静态检出 `item.xxx` 类取值（多为纯展示/跳转页）。
- 文案/筛选项：一键登录；手机验证码注册；我已阅读并同意；《服务协议》；和；《隐私政策》

### Shop

#### 问卷调查 — `pages/Shop/CollectWps/index`

- 代码目录：`omni-synth-frontend/miniprogram/src/pages/Shop/CollectWps`
- 字段：`answer`、`flag`、`label`、`repeatFlag`、`require`、`tempFilePath`、`tempFiles`、`url`、`value`
- 文案/筛选项：您提交的信息已通过审核；活动已结束；提交；已发放用户；已发放；删除；添加文件；请输入详细地址
- 接口：`GET /marketing/informationCollection/listUserInformationCollectionByCollectionId`

#### 设置地址 — `pages/Shop/SetAddressBook/index`

- 代码目录：`omni-synth-frontend/miniprogram/src/pages/Shop/SetAddressBook`
- 字段：该页未静态检出 `item.xxx` 类取值（多为纯展示/跳转页）。
- 文案/筛选项：保存；请输入收货人；请输手机号；请输详细地址

#### pages/Shop/WxPageInfo/index — `pages/Shop/WxPageInfo/index`

- 代码目录：`omni-synth-frontend/miniprogram/src/pages/Shop/WxPageInfo`
- 字段：`fullScreen`、`goodsId`、`id`、`status`、`width`
- 文案/筛选项：播放；已结束；未开始；回放；免费

#### 详情 — `pages/Shop/PayShopDetail/index`

- 代码目录：`omni-synth-frontend/miniprogram/src/pages/Shop/PayShopDetail`
- 字段：`goodsType`
- 文案/筛选项：已购；直播中
- 接口：`GET /user/goods/getUserBuyGoodsDetail`

#### 商品详情 — `pages/Shop/ShopDetail/index`

- 代码目录：`omni-synth-frontend/miniprogram/src/pages/Shop/ShopDetail`
- 字段：`goodsSkuList`、`price`、`propertyDesc`、`secKillPrice`、`secKillStock`、`skuId`、`value`
- 文案/筛选项：口令兑换；兑换；数量；确认；套餐；总价 ：；实付 ：；包含该课程的还有；兑换课程；联系客服；查看详情；立即兑换；跳转视频号；跳转直播号
- 接口：`POST /order/admin/adminOrderReserve`；`GET /user/goods/getGoodsDetail`；`POST /user/goods/viewGoods`

#### 表单列表 — `pages/Shop/FormList/index`

- 代码目录：`omni-synth-frontend/miniprogram/src/pages/Shop/FormList`
- 字段：该页未静态检出 `item.xxx` 类取值（多为纯展示/跳转页）。

#### 搜索商品 — `pages/Shop/SearchList/index`

- 代码目录：`omni-synth-frontend/miniprogram/src/pages/Shop/SearchList`
- 字段：`goodsName`、`key`、`label`、`page`、`value`
- 接口：`GET /user/goods/listGoods`

#### 商品列表 — `pages/Shop/ShopList/index`

- 代码目录：`omni-synth-frontend/miniprogram/src/pages/Shop/ShopList`
- 字段：`id`

#### 浏览 — `pages/Shop/RenderLink/index`

- 代码目录：`omni-synth-frontend/miniprogram/src/pages/Shop/RenderLink`
- 字段：`data`、`tempFilePath`
- 文案/筛选项：打开pdf文件

#### pages/Shop/WebView/index — `pages/Shop/WebView/index`

- 代码目录：`omni-synth-frontend/miniprogram/src/pages/Shop/WebView`
- 字段：该页未静态检出 `item.xxx` 类取值（多为纯展示/跳转页）。

#### 奖品列表 — `pages/Shop/PrizeList/index`

- 代码目录：`omni-synth-frontend/miniprogram/src/pages/Shop/PrizeList`
- 字段：`confirm`、`id`、`page`
- 文案/筛选项：未领取；已领取；已过期
- 接口：`GET /goods/lottery/listMyPrize`；`POST /goods/lottery/receivePrize`

#### 全部评论 — `pages/Shop/MutualAll/index`

- 代码目录：`omni-synth-frontend/miniprogram/src/pages/Shop/MutualAll`
- 字段：`collectFlag`、`id`、`likeAmount`、`likeFlag`、`page`
- 文案/筛选项：回复；说点什么
- 接口：`GET /post/getPostAnswerById`；`GET /post/listPostAnswerComment`

#### 回答 — `pages/Shop/MutualAsk/index`

- 代码目录：`omni-synth-frontend/miniprogram/src/pages/Shop/MutualAsk`
- 字段：该页未静态检出 `item.xxx` 类取值（多为纯展示/跳转页）。
- 文案/筛选项：请填写10字以上的问题描述，有助于帮您快速解决

#### pages/Shop/MutualDetail/index — `pages/Shop/MutualDetail/index`

- 代码目录：`omni-synth-frontend/miniprogram/src/pages/Shop/MutualDetail`
- 字段：`collectFlag`、`id`、`likeAmount`、`page`
- 文案/筛选项：删除；编辑；我来回答
- 接口：`GET /post/getPostById`；`GET /post/listPostAnswer`

#### 发布帖子 — `pages/Shop/MutualQuestion/index`

- 代码目录：`omni-synth-frontend/miniprogram/src/pages/Shop/MutualQuestion`
- 字段：`id`
- 文案/筛选项：存草稿；发布；添加标题会被更多人看到哦～；请输入
- 接口：`GET /teach/subject/listSubjectForCustomer`；`GET /post/getPostById`

#### 我的互助 — `pages/Shop/MyMutuaList/index`

- 代码目录：`omni-synth-frontend/miniprogram/src/pages/Shop/MyMutuaList`
- 字段：`answerAmount`、`collectFlag`、`id`、`page`
- 接口：`GET /post/listPost`

#### 录入发票 — `pages/Shop/FormDemo/index`

- 代码目录：`omni-synth-frontend/miniprogram/src/pages/Shop/FormDemo`
- 字段：`section`、`tempFilePaths`、`value`
- 文案/筛选项：删除；)
            case 'multiple': // 新增多选组件
                return (；)
            // case 'idCardUpload': // 身份证正反面上传组件
            //     return (
            //；身份证正面；上传正面；//                                             重新上传
            //；//                                             删除
            //；身份证反面；上传反面；正在识别身份证信息...；//     )
            case 'ocrImageUploadSelect': // 图片OCR识别组件
                console.log(imageKey, key, 'ocrImageUploadSelect')
                return (；上传ocr；提交申请

#### 预约详情 — `pages/Shop/teachDetail/index`

- 代码目录：`omni-synth-frontend/miniprogram/src/pages/Shop/teachDetail`
- 字段：`qaType`、`scheduleDate`
- 文案/筛选项：在线日历；选择时间；预约后不可取消，如时间冲突可调整预约

#### 在线日历 — `pages/Shop/Calendar/index`

- 代码目录：`omni-synth-frontend/miniprogram/src/pages/Shop/Calendar`
- 字段：`subjectId`、`teacherId`
- 文案/筛选项：老师

#### 学习 — `pages/Shop/ServiceList/index`

- 代码目录：`omni-synth-frontend/miniprogram/src/pages/Shop/ServiceList`
- 字段：`cover`、`page`
- 接口：`GET /user/goods/listGoods`

#### 详情 — `pages/Shop/RedMessage/index`

- 代码目录：`omni-synth-frontend/miniprogram/src/pages/Shop/RedMessage`
- 字段：`current`、`id`、`likeAmount`、`page`、`replyPostAnswerCommentList`、`value`、`videoContext`
- 文案/筛选项：回复；删除；您提交的信息正在审核；分享；爱评论的人运气不会差~
- 接口：`GET /post/getPostById`；`GET /post/listPostAnswerComment`

#### 视频详情 — `pages/Shop/VideoLook/index`

- 代码目录：`omni-synth-frontend/miniprogram/src/pages/Shop/VideoLook`
- 字段：该页未静态检出 `item.xxx` 类取值（多为纯展示/跳转页）。
- 文案/筛选项：分享
- 接口：`GET /common/video/getVideoDetailForUser`

### User

#### 我的邀请码 — `pages/User/ShareCode/index`

- 代码目录：`omni-synth-frontend/miniprogram/src/pages/User/ShareCode`
- 字段：该页未静态检出 `item.xxx` 类取值（多为纯展示/跳转页）。
- 文案/筛选项：快来学管家答疑和我一起发起疑问吧；学管家答疑小程序；保存名片；微信分享

#### 我的互助 — `pages/User/MyMutuaList/index`

- 代码目录：`omni-synth-frontend/miniprogram/src/pages/User/MyMutuaList`
- 字段：`answerAmount`、`collectFlag`、`id`、`page`
- 接口：`GET /post/listPost`

#### 我的收藏 — `pages/User/MyCollect/index`

- 代码目录：`omni-synth-frontend/miniprogram/src/pages/User/MyCollect`
- 字段：`answerAmount`、`id`、`page`
- 接口：`GET /post/listPost`

#### 线上答疑 — `pages/User/QaRecord/index`

- 代码目录：`omni-synth-frontend/miniprogram/src/pages/User/QaRecord`
- 字段：`page`

#### 地址列表 — `pages/User/AddressBookList/index`

- 代码目录：`omni-synth-frontend/miniprogram/src/pages/User/AddressBookList`
- 字段：`page`
- 文案/筛选项：新增地址

#### 待选课程 — `pages/User/SelectedCourses/index`

- 代码目录：`omni-synth-frontend/miniprogram/src/pages/User/SelectedCourses`
- 字段：`goodsId`、`skuId`
- 文案/筛选项：领取
- 接口：`GET /user/order/listUserGoodsPackage`；`POST /user/order/choosePackage`

#### 我的课程 — `pages/User/Course/index`

- 代码目录：`omni-synth-frontend/miniprogram/src/pages/User/Course`
- 字段：`page`
- 文案/筛选项：直播中；查看回放

#### pages/User/WorkList/index — `pages/User/WorkList/index`

- 代码目录：`omni-synth-frontend/miniprogram/src/pages/User/WorkList`
- 字段：`checkStatus`、`id`、`label`、`page`、`status`、`subjectName`
- 文案/筛选项：全选；删除；我的作品；我赞过的；我的消息
- 接口：`GET /post/listPost`；`GET /user/goods/listGoods`；`GET /teach/subject/listSubjectForCustomer`；`GET /post/listPostMessage`

#### 我的助学金申请 — `pages/User/Active/index`

- 代码目录：`omni-synth-frontend/miniprogram/src/pages/User/Active`
- 字段：`endTime`、`id`、`startTime`
- 文案/筛选项：没有更多了
- 接口：`GET /marketing/informationCollection/listMyInformationCollection`；`GET /marketing/informationCollection/listInformationCollectionForUser`

#### 活动 — `pages/User/ActiveJoin/index`

- 代码目录：`omni-synth-frontend/miniprogram/src/pages/User/ActiveJoin`
- 字段：`endTime`、`id`、`startTime`
- 文案/筛选项：没有更多了
- 接口：`GET /marketing/informationCollection/listMyInformationCollection`；`GET /marketing/informationCollection/listInformationCollectionForUser`

#### 商品收藏 — `pages/User/CollectList/index`

- 代码目录：`omni-synth-frontend/miniprogram/src/pages/User/CollectList`
- 字段：`collectFlag`、`cover`、`description`、`goodsName`、`id`、`page`
- 接口：`GET /user/goods/listUserCollectGoods`

#### 我的排班 — `pages/User/ScheduleList/index`

- 代码目录：`omni-synth-frontend/miniprogram/src/pages/User/ScheduleList`
- 字段：`campusId`、`campusName`、`code`、`curseAmount`、`curseName`、`endTime`、`goodsAmount`、`id`、`maxStudentAmount`、`orderUserAmount`、`payFee`、`personalFlag`、`qaTypes`、`reserveGoodsName`、`reviewList`、`reviewNum`、`scheduleDate`、`startTime`、`studentNum`、`subjectId`、`teacherId`、`teacherIds`、`teacherName`、`title`、`transformationNum`、`value`
- 文案/筛选项：预约私教课；修改；复制课程总结
- 接口：`GET /teach/scheduleConfig/listMyScheduleDate`；`GET /teach/scheduleConfig/courseSummary`；`POST /teach/scheduleConfig/batchUpdateScheduleDateMaxStudentAmount`

#### 排班搜索 — `pages/User/ScheduleSearch/index`

- 代码目录：`omni-synth-frontend/miniprogram/src/pages/User/ScheduleSearch`
- 字段：`bindQywxFlag`、`confirm`、`content`、`cover`、`douyinGoodsId`、`endTime`、`goodsAmount`、`goodsId`、`goodsName`、`id`、`keyword`、`mobile`、`nickname`、`orderSn`、`personalFlag`、`profile`、`reserveDouyinGoodsId`、`reserveFee`、`reserveGoodsAmount`、`reserveGoodsCover`、`reserveGoodsId`、`reserveGoodsName`、`reserveGoodsPrice`、`reserveSkuId`、`reserveSkuName`、`reviewImageUrl`、`scheduleDate`、`searchEndDate`、`searchStartDate`、`skuId`、`startTime`、`thirdOrderSn`、`userId`、`username`、`value`
- 文案/筛选项：筛选条件；用户姓名/手机；订单编号；第三方订单号；商品名称；预约开始时间；预约结束时间；重置；筛选；门店：；手机号：；已绑定企微；第三方订单号：；商品名称：；预约时间：；取消预约；录入订单；金额充值；发优惠券；订单评价；请输入用户姓名/手机；请输入订单编号；请输入第三方订单号；请输入商品名称
- 接口：`POST /order/admin/cancelReverse`；`GET /order/admin/listUserOrderReserve`；`POST /user/admin/updateUser`；`POST /user/admin/updateUser`

#### 我的充值金 — `pages/User/RechargeRecord/index`

- 代码目录：`omni-synth-frontend/miniprogram/src/pages/User/RechargeRecord`
- 字段：`addType`、`id`、`limit`、`page`、`rechargeMoney`
- 文案/筛选项：用途：；订单号：；总收入；总支出；上拉加载更多...；暂无充值记录
- 接口：`GET /user/listMyRechargeRecord`

#### 我的优惠券 — `pages/User/CouponList/index`

- 代码目录：`omni-synth-frontend/miniprogram/src/pages/User/CouponList`
- 字段：`id`、`limit`、`page`
- 文案/筛选项：上拉加载更多
- 接口：`GET /user/listMyCoupon`

#### 客户列表 — `pages/User/CustomerList/index`

- 代码目录：`omni-synth-frontend/miniprogram/src/pages/User/CustomerList`
- 字段：`campusNames`、`id`、`keyword`、`mobile`、`profile`、`userDesc`、`username`、`value`
- 文案/筛选项：客户列表；新增；用户姓名/手机；重置；筛选；录入订单；录入充值金；发放优惠券；修改信息；请输入用户姓名/手机
- 接口：`GET /user/admin/searchUser`

#### 修改信息 — `pages/User/CustomerEdit/index`

- 代码目录：`omni-synth-frontend/miniprogram/src/pages/User/CustomerEdit`
- 字段：`code`、`mobile`、`value`
- 文案/筛选项：姓名；手机号；备注；请输入姓名；请输入备注
- 接口：`POST /user/admin/updateUser`；`POST /user/admin/updateUser`

#### 录入用户 — `pages/User/CustomerCreate/index`

- 代码目录：`omni-synth-frontend/miniprogram/src/pages/User/CustomerCreate`
- 字段：`buttonList`、`code`、`id`、`mobile`、`orderSn`、`value`
- 文案/筛选项：姓名；手机号；门店；关联订单号；备注；请输入姓名；请输入手机号；请输入订单号搜索；请输入备注
- 接口：`GET /teach/campus/listMyCampus`；`GET /order/admin/searchOrder`；`POST /user/admin/saveUser`

### Order

#### 订单列表 — `pages/Order/OrderList/index`

- 代码目录：`omni-synth-frontend/miniprogram/src/pages/Order/OrderList`
- 字段：`orderSn`、`page`、`remainReserveAmount`、`totalReserveAmount`
- 文案/筛选项：待付款；已支付；已完成；取消订单；立即预约；再次预约；取消预约
- 接口：`POST /user/order/cancelReverse`；`POST /user/order/cancelOrder`

#### 订单详情 — `pages/Order/OrderDetails/index`

- 代码目录：`omni-synth-frontend/miniprogram/src/pages/Order/OrderDetails`
- 字段：`type`
- 文案/筛选项：等待付款；剩余时间：；已支付；已完成；顾亨；地址：新疆维吾尔自治区博尔塔拉蒙古自治州温泉县团结大道534号；复制；取消订单；立即预约；再次预约；取消预约
- 接口：`GET /user/order/getOrderDetail`；`POST /user/order/cancelReverse`；`POST /user/order/cancelOrder`

#### 确认订单 — `pages/Order/PayOrder/index`

- 代码目录：`omni-synth-frontend/miniprogram/src/pages/Order/PayOrder`
- 字段：`defaultFlag`、`goodsCommerceId`、`id`、`secKillId`、`secKillSkuId`
- 文案/筛选项：请先添加收货地址；留言；提交订单；设为默认；新增地址；保存；请输入您的备注；请输入收货人；请输手机号；请输详细地址
- 接口：`GET /user/goods/getGoodsBuyPageInfo`；`GET /marketing/informationCollection/checkUserNeedInformationCollection`；`POST /user/order/calculateOrderPrice`；`POST /user/order/submitOrder`

#### 微信支付 — `pages/Order/OrderWeex/index`

- 代码目录：`omni-synth-frontend/miniprogram/src/pages/Order/OrderWeex`
- 字段：该页未静态检出 `item.xxx` 类取值（多为纯展示/跳转页）。

#### 预约记录 — `pages/Order/OrderUserList/index`

- 代码目录：`omni-synth-frontend/miniprogram/src/pages/Order/OrderUserList`
- 字段：`bindQywxFlag`、`code`、`confirm`、`content`、`cover`、`douyinGoodsId`、`goodsAmount`、`goodsId`、`id`、`mobile`、`nickname`、`orderSn`、`page`、`profile`、`reserveDouyinGoodsId`、`reserveFee`、`reserveGoodsAmount`、`reserveGoodsCover`、`reserveGoodsId`、`reserveGoodsName`、`reserveGoodsPrice`、`reserveSkuId`、`reserveSkuName`、`reviewImageUrl`、`scheduleDate`、`skuId`、`thirdOrderSn`、`userId`、`username`
- 文案/筛选项：审核；已审核；门店：；手机号：；已绑定企微；第三方订单号：；商品名称：；预约时间：；录入订单；金额充值；发优惠券；订单评价
- 接口：`POST /order/admin/cancelReverse`；`GET /order/admin/listUserOrderReserve`；`POST /user/admin/updateUser`；`POST /order/admin/checkUserOrderReserve`；`POST /user/admin/updateUser`

#### 订单审核 — `pages/Order/OrderCheckCenter/index`

- 代码目录：`omni-synth-frontend/miniprogram/src/pages/Order/OrderCheckCenter`
- 字段：`addAdminName`、`addOrderBalance`、`auditStage`、`balanceFee`、`campusName`、`certificateImages`、`checkAdminName`、`checkRemark`、`checkTime`、`couponInfo`、`createAdminId`、`createAdminName`、`createTime`、`enterAdminId`、`id`、`mobile`、`notReserveGoodsFlag`、`orderDate`、`orderDesc`、`orderSn`、`orderType`、`payFee`、`payStage`、`payTime`、`payType`、`pictures`、`realPayFee`、`receiptNo`、`rechargeMoney`、`remark`、`serialNo`、`status`、`tapIndex`、`totalFee`、`useOrderBalance`、`userCouponDesc`、`username`、`value`
- 文案/筛选项：优惠券信息：；收据图片：；审核；充值截图：；优惠券列表：；订单编号；用户姓名/手机；创建开始时间；创建结束时间；重置；筛选；用户姓名；复核状态；请输入订单编号；请输入用户姓名/手机；请输入用户姓名
- 接口：`GET /order/admin/searchToCheckOrder`；`GET /order/admin/listRechargeRecord`；`GET /order/admin/listCouponRecord`

#### 发放优惠券 — `pages/Order/OrderCouponGrant/index`

- 代码目录：`omni-synth-frontend/miniprogram/src/pages/Order/OrderCouponGrant`
- 字段：`couponCode`、`couponMoney`、`couponName`、`expireDate`、`fromOrderSn`、`fromUserReserveId`、`remark`、`value`
- 文案/筛选项：删除；备注；+ 添加优惠券；选择优惠券码；请输入优惠券码关键词后搜索；未找到匹配的优惠券码；请输入优惠券金额；请输入备注（可选）；输入优惠券码搜索
- 接口：`GET /common/couponName/listCouponName`；`GET /common/couponCode/listCouponCode`；`POST /order/admin/saveUserCoupon`

#### 录入充值金 — `pages/Order/OrderRechargeEntry/index`

- 代码目录：`omni-synth-frontend/miniprogram/src/pages/Order/OrderRechargeEntry`
- 字段：`fromOrderSn`、`fromUserReserveId`、`payStage`、`payTime`、`payType`、`receiptNo`、`rechargeMoney`、`value`
- 文案/筛选项：充值截图（可选）；请输入充值金金额；请输入交易单号
- 接口：`POST /order/admin/rechargeMoney`

#### 录入订单 — `pages/Order/OrderEnterEntry/index`

- 代码目录：`omni-synth-frontend/miniprogram/src/pages/Order/OrderEnterEntry`
- 字段：`addOrderBalance`、`balanceFee`、`certificateImages`、`content`、`couponCode`、`couponFlag`、`couponMoney`、`couponName`、`cover`、`douyinGoodsId`、`eventChannel`、`every`、`fromUserReserveId`、`goodsAmount`、`goodsCommerceId`、`goodsCover`、`goodsId`、`goodsName`、`goodsStatus`、`id`、`label`、`orderDate`、`payFee`、`payTime`、`payType`、`price`、`receiptNo`、`reserveDouyinGoodsId`、`reserveGoodsName`、`reserveGoodsPrice`、`reserveSkuName`、`roleIdentityList`、`selectedGoodsId`、`shopType`、`skuId`、`skuName`、`skuid`、`some`、`thirdOrderSn`、`useOrderBalance`、`userCouponIdList`、`value`、`verifyTime`
- 文案/筛选项：选择商品；数量；移除；商品数量；销售信息；收据编号；收据图片（可选）；订单描述；优惠券信息；优惠券列表；优惠券金额；支付信息；新增订单余额；使用订单余额；支付时间；支付方式；核销时间；请输入数量；请输入收据编号；请输入订单描述；请输入应收金额；请输入实收金额；请输入余额支付金额；请输入新增订单余额；请输入使用订单余额
- 接口：`GET /user/admin/listUserCoupon`；`POST /order/admin/enterOrder`；`GET /user/goods/getGoodsDetail`

#### 订单评价 — `pages/Order/OrderReviewEntry/index`

- 代码目录：`omni-synth-frontend/miniprogram/src/pages/Order/OrderReviewEntry`
- 字段：`value`
- 文案/筛选项：订单评价；评价内容；上传图片；请输入评价内容
- 接口：`POST /order/admin/updateOrderReviewImageUrl`；`POST /order/admin/editOrSaveReview`；`GET /order/admin/getReview`

#### 门店订单审核 — `pages/Order/OrderCampusCheck/index`

- 代码目录：`omni-synth-frontend/miniprogram/src/pages/Order/OrderCampusCheck`
- 字段：`addAdminName`、`addOrderBalance`、`auditStage`、`balanceFee`、`campusName`、`certificateImages`、`couponCode`、`couponMoney`、`couponName`、`createTime`、`enterAdminId`、`goodsAmount`、`goodsCover`、`goodsId`、`goodsName`、`id`、`mobile`、`notReserveGoodsFlag`、`orderDate`、`orderDesc`、`orderSn`、`orderType`、`payFee`、`payTime`、`payType`、`price`、`realPayFee`、`receiptNo`、`remark`、`status`、`totalFee`、`useOrderBalance`、`userCouponDesc`、`username`、`value`
- 文案/筛选项：订单信息；订单编号；审核进度；订单状态；姓名；手机号；门店；商品；订单类型；支付方式；支付时间；开单时间；订单备注；创建时间；创建人；商品售价；应收金额；实收金额；新增订单余额；使用订单余额；收据编号；收据图片；余额支付金额；优惠券总金额；优惠券信息
- 接口：`POST /order/admin/checkOrder`

#### 门店充值金审核 — `pages/Order/RechargeCampusCheck/index`

- 代码目录：`omni-synth-frontend/miniprogram/src/pages/Order/RechargeCampusCheck`
- 字段：`auditStage`、`campusName`、`certificateImages`、`createAdminId`、`createAdminName`、`id`、`mobile`、`payStage`、`payTime`、`pictures`、`receiptNo`、`rechargeMoney`、`serialNo`、`username`、`value`
- 文案/筛选项：充值信息；记录ID；审核进度；姓名；手机号；门店；充值金额；款项类型；流水号；交易单号；支付时间；充值截图；审核；审核状态；发放人；备注；请输入审核备注
- 接口：`POST /order/admin/checkRechargeMoney`

#### 门店优惠券审核 — `pages/Order/CouponCampusCheck/index`

- 代码目录：`omni-synth-frontend/miniprogram/src/pages/Order/CouponCampusCheck`
- 字段：`campusName`、`couponCode`、`couponInfo`、`couponMoney`、`couponName`、`couponTime`、`createAdminId`、`createAdminName`、`createTime`、`id`、`mobile`、`status`、`username`、`value`
- 文案/筛选项：优惠券信息；状态；姓名；手机号；门店；创建人；创建时间；优惠券列表；审核；审核状态；发放人；备注；请输入审核备注
- 接口：`POST /order/admin/checkUserCoupon`

#### 选择商品 — `pages/Order/OrderEnterGoodsSelect/index`

- 代码目录：`omni-synth-frontend/miniprogram/src/pages/Order/OrderEnterGoodsSelect`
- 字段：`couponFlag`、`cover`、`douyinGoodsId`、`goodsCategoryList`、`goodsCategoryName`、`goodsName`、`id`、`price`、`priceType`、`serviceList`、`skuid`、`value`
- 文案/筛选项：名称；价格类型；商品类目；查询；暂无可选商品；暂无封面；请输入商品名称

#### 预约列表 — `pages/Order/OrderReserveList/index`

- 代码目录：`omni-synth-frontend/miniprogram/src/pages/Order/OrderReserveList`
- 字段：`campusIds`、`campusName`、`confirm`、`endTime`、`goodsName`、`id`、`keyword`、`mobile`、`orderSn`、`personalFlag`、`reserveCampusName`、`reserveDate`、`reserveEndTime`、`reserveGoodsName`、`reserveStartTime`、`reserveTeacherName`、`reserveTeacherProfile`、`scheduleDate`、`searchEndDate`、`searchStartDate`、`startTime`、`status`、`teacherId`、`teacherName`、`thirdOrderSn`、`username`、`value`
- 文案/筛选项：已上课；未上课；用户姓名/手机；订单编号；第三方订单号；商品名称；老师；门店；预约开始时间；预约结束时间；重置；筛选；私教课；小团课；审核；已审核；订单号：；三方订单号：；请输入用户姓名/手机；请输入订单编号；请输入第三方订单号；请输入商品名称
- 接口：`POST /order/admin/checkUserOrderReserve`；`GET /teach/campus/listMyCampus`；`GET /teach/teacher/listTeacher`；`GET /order/admin/listUserOrderReserve`

#### 订单未认领跟进 — `pages/Order/OrderRemindList/index`

- 代码目录：`omni-synth-frontend/miniprogram/src/pages/Order/OrderRemindList`
- 字段：`mobileTime`、`remindType`、`thirdOrderSn`、`thirdUserMobile`
- 文案/筛选项：未认领订单数；未跟进订单数；第三方订单号：；用户手机号：；手机号获取时间：
- 接口：`POST /order/admin/listOrderRemind`

#### 预约 — `pages/Order/OrderResever/index`

- 代码目录：`omni-synth-frontend/miniprogram/src/pages/Order/OrderResever`
- 字段：`campusName`、`collectFlag`、`cover`、`fullAddress`、`goodsName`、`id`、`isAvailable`、`lat`、`latitude`、`lnt`、`longitude`、`orderSn`、`price`、`reservePageCampusList`、`reservePageScheduleDateList`、`reservePageScheduleTimeList`、`scheduleDate`、`userOrderReserveId`
- 文案/筛选项：选择校区；推荐商品；完成；满；选择服务类型；选择时间段；选择老师；确认预约
- 接口：`GET /user/order/reservePage`；`POST /user/order/orderReverse`；`GET /user/goods/listGoodsByGoodsRecommended`

#### 私教课预约 — `pages/Order/OrderPersonal/index`

- 代码目录：`omni-synth-frontend/miniprogram/src/pages/Order/OrderPersonal`
- 字段：`campusName`、`createDate`、`createTime`、`createdAt`、`createdTime`、`fullAddress`、`gmtCreate`、`goodsName`、`id`、`itemName`、`lat`、`latitude`、`lnt`、`longitude`、`orderDesc`、`productName`、`remainReserveAmount`、`skuName`、`thirdOrderSn`、`userList`、`value`
- 文案/筛选项：请尝试其他搜索词；选择校区；选择服务类型；选择老师；确认预约；输入手机号或姓名点击查询确认私教课用户
- 接口：`POST /order/admin/adminOrderReserve`；`GET /user/order/reservePage`；`GET /order/admin/listUserCheckedOrder`；`GET /order/admin/personalReservePage`；`GET /user/goods/listGoodsByGoodsRecommended`

### index

#### 重定向 — `pages/index/redirect/index`

- 代码目录：`omni-synth-frontend/miniprogram/src/pages/index/redirect`
- 字段：该页未静态检出 `item.xxx` 类取值（多为纯展示/跳转页）。

## 六、小程序接口清单

| fn | method | endpoint | source |
|---|---|---|---|
| `fetchMyPrize` | GET | `/goods/lottery/listMyPrize` | `omni-synth-frontend/miniprogram/src/server/order/index.js` |
| `fakeReceivePrize` | POST | `/goods/lottery/receivePrize` | `omni-synth-frontend/miniprogram/src/server/order/index.js` |
| `fetchUserGoodsPackage` | GET | `/user/order/listUserGoodsPackage` | `omni-synth-frontend/miniprogram/src/server/order/index.js` |
| `fakeChoosePackage` | POST | `/user/order/choosePackage` | `omni-synth-frontend/miniprogram/src/server/order/index.js` |
| `fetchGoodsBuyPageInfo` | GET | `/user/goods/getGoodsBuyPageInfo` | `omni-synth-frontend/miniprogram/src/server/order/index.js` |
| `fetchUserNeedInformationCollection` | GET | `/marketing/informationCollection/checkUserNeedInformationCollection` | `omni-synth-frontend/miniprogram/src/server/order/index.js` |
| `fetchOrderDetail` | GET | `/user/order/getOrderDetail` | `omni-synth-frontend/miniprogram/src/server/order/index.js` |
| `fakeCalculateOrderPrice` | POST | `/user/order/calculateOrderPrice` | `omni-synth-frontend/miniprogram/src/server/order/index.js` |
| `fakeSubmitOrder` | POST | `/user/order/submitOrder` | `omni-synth-frontend/miniprogram/src/server/order/index.js` |
| `fakeWechatPayInfo` | POST | `/pay/wechat/getWechatPayInfo` | `omni-synth-frontend/miniprogram/src/server/order/index.js` |
| `fetchPrePaymentOrderWechatPayInfo` | POST | `/pay/wechat/getPrePaymentOrderWechatPayInfo` | `omni-synth-frontend/miniprogram/src/server/order/index.js` |
| `fakeUserReserve` | POST | `/order/admin/adminOrderReserve` | `omni-synth-frontend/miniprogram/src/server/order/index.js` |
| `fakeCancelReverse` | POST | `/user/order/cancelReverse` | `omni-synth-frontend/miniprogram/src/server/order/index.js` |
| `fakeAdminCancelReverse` | POST | `/order/admin/cancelReverse` | `omni-synth-frontend/miniprogram/src/server/order/index.js` |
| `fetchListMyReserveOrderBySchedule` | GET | `/order/admin/listUserOrderReserve` | `omni-synth-frontend/miniprogram/src/server/order/index.js` |
| `fetchListOrderCollectGoods` | GET | `/goods/listOrderCollectGoods` | `omni-synth-frontend/miniprogram/src/server/order/index.js` |
| `fakeUpdateUser` | POST | `/user/admin/updateUser` | `omni-synth-frontend/miniprogram/src/server/order/index.js` |
| `fetchListCouponName` | GET | `/common/couponName/listCouponName` | `omni-synth-frontend/miniprogram/src/server/order/index.js` |
| `fetchListCouponCode` | GET | `/common/couponCode/listCouponCode` | `omni-synth-frontend/miniprogram/src/server/order/index.js` |
| `fakeSaveUserCoupon` | POST | `/order/admin/saveUserCoupon` | `omni-synth-frontend/miniprogram/src/server/order/index.js` |
| `fakeRchargeMoney` | POST | `/order/admin/rechargeMoney` | `omni-synth-frontend/miniprogram/src/server/order/index.js` |
| `fetchListUserCoupon` | GET | `/user/admin/listUserCoupon` | `omni-synth-frontend/miniprogram/src/server/order/index.js` |
| `fakeEnterOrder` | POST | `/order/admin/enterOrder` | `omni-synth-frontend/miniprogram/src/server/order/index.js` |
| `fakeUpdateOrderReviewImageUrl` | POST | `/order/admin/updateOrderReviewImageUrl` | `omni-synth-frontend/miniprogram/src/server/order/index.js` |
| `fakeEditOrSaveReview` | POST | `/order/admin/editOrSaveReview` | `omni-synth-frontend/miniprogram/src/server/order/index.js` |
| `fetchOrderReview` | GET | `/order/admin/getReview` | `omni-synth-frontend/miniprogram/src/server/order/index.js` |
| `fetchSearchToCheckOrder` | GET | `/order/admin/searchToCheckOrder` | `omni-synth-frontend/miniprogram/src/server/order/index.js` |
| `fetchListRechargeRecord` | GET | `/order/admin/listRechargeRecord` | `omni-synth-frontend/miniprogram/src/server/order/index.js` |
| `fetchListCouponRecord` | GET | `/order/admin/listCouponRecord` | `omni-synth-frontend/miniprogram/src/server/order/index.js` |
| `fakeCheckOrder` | POST | `/order/admin/checkOrder` | `omni-synth-frontend/miniprogram/src/server/order/index.js` |
| `fakeCheckUserOrderReserve` | POST | `/order/admin/checkUserOrderReserve` | `omni-synth-frontend/miniprogram/src/server/order/index.js` |
| `fakeCheckRechargeMoney` | POST | `/order/admin/checkRechargeMoney` | `omni-synth-frontend/miniprogram/src/server/order/index.js` |
| `fakeCheckUserCoupon` | POST | `/order/admin/checkUserCoupon` | `omni-synth-frontend/miniprogram/src/server/order/index.js` |
| `fetchListAdminAction` | GET | `/common/adminAction/listAdminAction` | `omni-synth-frontend/miniprogram/src/server/order/index.js` |
| `fetchListAdminSimpleInfo` | GET | `/auth/admin/listAdminSimpleInfo` | `omni-synth-frontend/miniprogram/src/server/order/index.js` |
| `fetchListMyCampus` | GET | `/teach/campus/listMyCampus` | `omni-synth-frontend/miniprogram/src/server/order/index.js` |
| `fetchListTeacher` | GET | `/teach/teacher/listTeacher` | `omni-synth-frontend/miniprogram/src/server/order/index.js` |
| `fetchReservePage` | GET | `/user/order/reservePage` | `omni-synth-frontend/miniprogram/src/server/order/index.js` |
| `fetchListUserOrderReserve` | GET | `/order/admin/listUserOrderReserve` | `omni-synth-frontend/miniprogram/src/server/order/index.js` |
| `fakeCancelOrder` | POST | `/user/order/cancelOrder` | `omni-synth-frontend/miniprogram/src/server/order/index.js` |
| `fetchListUserCheckedOrder` | GET | `/order/admin/listUserCheckedOrder` | `omni-synth-frontend/miniprogram/src/server/order/index.js` |
| `fetchPersonalReservePage` | GET | `/order/admin/personalReservePage` | `omni-synth-frontend/miniprogram/src/server/order/index.js` |
| `fakeOrderReverseUser` | POST | `/user/order/orderReverse` | `omni-synth-frontend/miniprogram/src/server/order/index.js` |
| `fetchSearchOrder` | GET | `/order/admin/searchOrder` | `omni-synth-frontend/miniprogram/src/server/order/index.js` |
| `fetchListOrderRemind` | POST | `/order/admin/listOrderRemind` | `omni-synth-frontend/miniprogram/src/server/order/index.js` |
| `fetchUserHelpQa` | GET | `/post/listPost` | `omni-synth-frontend/miniprogram/src/server/shop/index.js` |
| `fetchGoodsDetail` | GET | `/user/goods/getGoodsDetail` | `omni-synth-frontend/miniprogram/src/server/shop/index.js` |
| `fetchUserBuyGoodsDetail` | GET | `/user/goods/getUserBuyGoodsDetail` | `omni-synth-frontend/miniprogram/src/server/shop/index.js` |
| `fetchViewGoods` | POST | `/user/goods/viewGoods` | `omni-synth-frontend/miniprogram/src/server/shop/index.js` |
| `fakeInBlackList` | POST | `/goods/checkInBlackList` | `omni-synth-frontend/miniprogram/src/server/shop/index.js` |
| `fetchListGoods` | GET | `/user/goods/listGoods` | `omni-synth-frontend/miniprogram/src/server/shop/index.js` |
| `fetchUserGoodsCommerce` | GET | `/goods/commerce/listUserGoodsCommerce` | `omni-synth-frontend/miniprogram/src/server/shop/index.js` |
| `fetchVideoPlayAuth` | GET | `/common/vod/getVideoPlayAuth` | `omni-synth-frontend/miniprogram/src/server/shop/index.js` |
| `fetchListSubjectForCustomer` | GET | `/teach/subject/listSubjectForCustomer` | `omni-synth-frontend/miniprogram/src/server/shop/index.js` |
| `fetchListUserHelpQaMessage` | GET | `/helpQa/listUserHelpQaMessage` | `omni-synth-frontend/miniprogram/src/server/shop/index.js` |
| `fetchUserHelpQaById` | GET | `/post/getPostById` | `omni-synth-frontend/miniprogram/src/server/shop/index.js` |
| `fetchUserHelpQaAnswer` | GET | `/post/listPostAnswer` | `omni-synth-frontend/miniprogram/src/server/shop/index.js` |
| `fetchUserHelpQaAnswerById` | GET | `/post/getPostAnswerById` | `omni-synth-frontend/miniprogram/src/server/shop/index.js` |
| `fetchUserHelpQaAnswerComment` | GET | `/post/listPostAnswerComment` | `omni-synth-frontend/miniprogram/src/server/shop/index.js` |
| `fetchListTeacherByGoodsId` | GET | `/teach/teacher/listTeacherByGoodsId` | `omni-synth-frontend/miniprogram/src/server/shop/index.js` |
| `fetchtPostMessage` | GET | `/post/listPostMessage` | `omni-synth-frontend/miniprogram/src/server/shop/index.js` |
| `fetchListMyInformationCollection` | GET | `/marketing/informationCollection/listMyInformationCollection` | `omni-synth-frontend/miniprogram/src/server/shop/index.js` |
| `fetchListUserInformationCollectionByCollectionId` | GET | `/marketing/informationCollection/listUserInformationCollectionByCollectionId` | `omni-synth-frontend/miniprogram/src/server/shop/index.js` |
| `fetchListCampus` | GET | `/teach/campus/listCampus` | `omni-synth-frontend/miniprogram/src/server/shop/index.js` |
| `fetchListInformationCollectionForUser` | GET | `/marketing/informationCollection/listInformationCollectionForUser` | `omni-synth-frontend/miniprogram/src/server/shop/index.js` |
| `fetchtListVideoForUser` | GET | `/common/video/listVideoForUser` | `omni-synth-frontend/miniprogram/src/server/shop/index.js` |
| `fetchtVideoDetailForUser` | GET | `/common/video/getVideoDetailForUser` | `omni-synth-frontend/miniprogram/src/server/shop/index.js` |
| `fetchListGoodsByGoodsRecommended` | GET | `/user/goods/listGoodsByGoodsRecommended` | `omni-synth-frontend/miniprogram/src/server/shop/index.js` |
| `fetchListUserCollectGoods` | GET | `/user/goods/listUserCollectGoods` | `omni-synth-frontend/miniprogram/src/server/shop/index.js` |
| `fetchListMyScheduleDate` | GET | `/teach/scheduleConfig/listMyScheduleDate` | `omni-synth-frontend/miniprogram/src/server/shop/index.js` |
| `fetchCourseSummary` | GET | `/teach/scheduleConfig/courseSummary` | `omni-synth-frontend/miniprogram/src/server/shop/index.js` |
| `fakeBatchUpdateScheduleDateMaxStudentAmount` | POST | `/teach/scheduleConfig/batchUpdateScheduleDateMaxStudentAmount` | `omni-synth-frontend/miniprogram/src/server/shop/index.js` |
| `fetchListMyCoupon` | GET | `/user/listMyCoupon` | `omni-synth-frontend/miniprogram/src/server/shop/index.js` |
| `fetchListMyRechargeRecord` | GET | `/user/listMyRechargeRecord` | `omni-synth-frontend/miniprogram/src/server/shop/index.js` |
| `fetchSearchUser` | GET | `/user/admin/searchUser` | `omni-synth-frontend/miniprogram/src/server/user/index.js` |
| `fakeSaveUser` | POST | `/user/admin/saveUser` | `omni-synth-frontend/miniprogram/src/server/user/index.js` |
| `fakeUpdateUser` | POST | `/user/admin/updateUser` | `omni-synth-frontend/miniprogram/src/server/user/index.js` |

> 注意：小程序部分接口与管理端共用（如 `/user/admin/searchUser`），字段名须与 `02-field-dictionary.md` 保持一致；
> 门店端审核类接口（如 `pages/Order/*Check`）在管理端菜单中也有对应页面，属于「两端同字段、不同入口」。
