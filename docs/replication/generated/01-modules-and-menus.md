# 功能模块与菜单（线上实测）

> 证据：`evidence/menu.json`，2026-11-24 使用管理员账号登录后调用
> `GET /auth/listLoginAdminAccess` 的只读快照。本文只整理真实存在的菜单、字段与代码映射，不设计新原型。

## 一、顶层模块

| 模块 | accessId | weight | icon | 页面数 | 路由数 |
|---|---:|---:|---|---:|---:|
| 概览 | 298 | 80 | DataInfo | 1 | 1/1 |
| 交易 | 94 | 70 | OrderInfo | 30 | 30/30 |
| 客户 | 54 | 40 | UserIcon | 2 | 2/2 |
| 营销 | 43 | 30 | MarketingIcon | 18 | 18/18 |
| 报表 | 277 | 29 | DataInfo | 11 | 11/11 |
| 设置  | 60 | 28 | SettingIcon | 6 | 6/6 |

## 二、完整菜单树

- **概览** · id=298 · weight=80 · icon=DataInfo
  - **概览** — `/overview` · id=299 · weight=1 · component=`./Overview`
- **交易** · id=94 · weight=70 · icon=OrderInfo
  - **订单管理** · id=95 · weight=10 · icon=
    - **门店订单** — `/order/orderMyList` · id=239 · weight=30 · component=`./OrderModule/OrderMyList` · pageFieldType=`orderMyList`
    - **门店订单.** — `/order/orderMyCampus` · id=241 · weight=20 · component=`./OrderModule/OrderList` · pageFieldType=`orderList`
    - **线上核销订单** — `/order/orderDouyinList` · id=259 · weight=10 · component=`./OrderModule/OrderList` · pageFieldType=`orderList`
    - **化妆品订单** — `/order/orderReserveGoodsList` · id=258 · weight=3 · component=`./OrderModule/OrderList` · pageFieldType=`orderList`
    - **充值金列表** — `/order/rechargeRecord` · id=232 · weight=2 · component=`./OrderModule/RechargeRecord`
    - **线上订单** — `/order/orderOnlineList` · id=285 · weight=1 · component=`./OrderModule/ThirdOrder`
    - **门店充值金列表** — `/order/rechargeCampusRecord` · id=253 · weight=1 · component=`./OrderModule/RechargeRecord`
    - **订单** — `/order/orderList` · id=96 · weight=1 · component=`./OrderModule/OrderList` · pageFieldType=`orderList`
    - **门店转单记录** — `/order/campusTransferRecord` · id=303 · weight=0 · component=`./OrderModule/CampusTransferRecord`
    - **查优惠券** — `/order/userCouponQuery` · id=291 · weight=0 · component=`./OrderModule/UserCouponQuery` · pageFieldType=`userCouponQuery`
  - **预约** · id=262 · weight=6 · icon=
    - **预约课程创建** — `/order/orderEnterList` · id=257 · weight=3 · component=`./OrderModule/OrderList` · pageFieldType=`orderList`
    - **门店预约列表.** — `/order/orderCampusReservation` · id=269 · weight=2 · component=`./OrderModule/OrderReservation`
    - **预约列表** — `/order/orderReservation` · id=227 · weight=1 · component=`./OrderModule/OrderReservation`
    - **门店预约列表** — `/order/ordermyDepartmentReservation` · id=248 · weight=1 · component=`./OrderModule/OrderReservation`
  - **履约订单** · id=261 · weight=4 · icon=
    - **客户列表** — `/order/thirdOrder` · id=236 · weight=10 · component=`./OrderModule/ThirdOrder`
    - **未认领订单** — `/order/thirdfollowList` · id=263 · weight=8 · component=`./OrderModule/ThirdOrder`
    - **核销订单** — `/order/thirdVerifyOrder` · id=237 · weight=4 · component=`./OrderModule/ThirdOrder`
    - **退款订单** — `/order/thirdRefundOrder` · id=238 · weight=3 · component=`./OrderModule/ThirdOrder`
  - **退款** · id=260 · weight=3 · icon=
    - **退充值金和券** — `/order/refundVouchersSet` · id=244 · weight=10 · component=`./OrderModule/RefundVouchersSet`
    - **充值金和券退款记录** — `/order/checkRefundBalanceAndCouponCampusList` · id=266 · weight=1 · component=`./OrderModule/CheckRefundBalanceAndCouponList`
    - **门店操作订单退款** — `/order/orderRefundCampus` · id=255 · weight=1 · component=`./OrderModule/OrderList` · pageFieldType=`orderList`
    - **化妆品退款记录** — `/order/userOrderCampusRefund` · id=254 · weight=1 · component=`./OrderModule/UserOrderRefund`
    - **充值金退款记录** — `/order/userRechargeCampusRecord` · id=251 · weight=1 · component=`./OrderModule/UserRechargeRecord`
  - **审核** · id=231 · weight=1 · icon=
    - **门店订单审核** — `/order/checkOrderCampusList` · id=242 · weight=12 · component=`./OrderModule/CheckOrderList`
    - **门店预约审核** — `/order/checkCampusReserveList` · id=292 · weight=11 · component=`./OrderModule/CheckCampusReserveList`
    - **审核订单退款** — `/order/checkUserOrderRefund` · id=267 · weight=1 · component=`./OrderModule/CheckUserOrderRefund`
    - **审核充值金和券退款** — `/order/checkRefundBalanceAndCouponList` · id=265 · weight=1 · component=`./OrderModule/CheckRefundBalanceAndCouponList`
    - **门店优惠券审核** — `/order/couponCampusRecord` · id=247 · weight=1 · component=`./OrderModule/CouponRecord`
    - **门店充值金审核** — `/order/rechargeCampusRecord` · id=246 · weight=1 · component=`./OrderModule/RechargeRecord`
    - **门店审核** — `/order/orderCampusCheckList` · id=245 · weight=1 · component=`./OrderModule/OrderCheckList` · pageFieldType=`orderCheckList`
- **客户** · id=54 · weight=40 · icon=UserIcon
  - **客户列表** · id=55 · weight=10 · icon=
    - **客户列表** — `/userModule/overviewSettingList` · id=59 · weight=70 · component=`./UserModule/User`
    - **门店用户** — `/userModule/overviewCampusSettingList` · id=252 · weight=1 · component=`./UserModule/User`
- **营销** · id=43 · weight=30 · icon=MarketingIcon
  - **教务** · id=205 · weight=1 · icon=
    - **分校排课表** — `/answeringModule/fulfillmentScheduleDate` · id=300 · weight=2 · component=`./AnsweringModule/FulfillmentScheduleDate`
    - **门店老师** — `/answeringModule/answeringCampusAccount` · id=243 · weight=1 · component=`./AnsweringModule/AnsweringAccount`
    - **校区排班** — `/systemModule/myScheduleDate` · id=230 · weight=1 · component=`./SystemModule/MyScheduleDate`
    - **全部排班** — `/answeringModule/answeringScheduleDate` · id=229 · weight=1 · component=`./AnsweringModule/AnsweringScheduleDate`
    - **门店** — `/answeringModule/answeringCampus` · id=209 · weight=1 · component=`./AnsweringModule/AnsweringCampus`
    - **老师** — `/answeringModule/answeringAccount` · id=212 · weight=1 · component=`./AnsweringModule/AnsweringAccount`
    - **科目** — `/answeringModule/answeringSubject` · id=208 · weight=1 · component=`./AnsweringModule/AnsweringSubject`
    - **老师标签** — `/answeringModule/answeringTeacherTag` · id=207 · weight=1 · component=`./AnsweringModule/AnsweringTeacherTag`
    - **维护全部排班** — `/answeringModule/settingAllScheduleDate` · id=271 · weight=0 · component=`./AnsweringModule/SettingMyScheduleDate`
    - **维护门店排班** — `/answeringModule/settingMyScheduleDate` · id=270 · weight=0 · component=`./AnsweringModule/SettingMyScheduleDate`
  - **业务功能** · id=52 · weight=1 · icon=
    - **商品分类** — `/commodityModule/goodsMaterial` · id=197 · weight=100 · component=`./CommodityModule/GoodsMaterial`
    - **移动店铺装修** — `/weChatModule/wechatPage` · id=188 · weight=1 · component=`./WeChatModule/WechatPage`
    - **服务商品** — `/marketingModule/demandServiceVideo` · id=204 · weight=0 · component=`./MarketingModule/DemandServiceVideo`
  - **通用素材** · id=49 · weight=1 · icon=
    - **学习视频** — `/marketingModule/videoList` · id=228 · weight=1 · component=`./MarketingModule/VideoList`
    - **素材管理** — `/marketingModule/manage` · id=51 · weight=1 · component=`./MarketingModule/Manage`
  - **客户运营** · id=47 · weight=1 · icon=
    - **帖子列表** — `/answeringModule/answeringMutualList` · id=226 · weight=1 · component=`./AnsweringModule/AnsweringMutualList`
    - **评论列表** — `/answeringModule/answeringCommentList` · id=225 · weight=1 · component=`./AnsweringModule/AnsweringCommentList`
    - **信息采集** — `/marketingModule/wpsForm` · id=48 · weight=1 · component=`./MarketingModule/WpsForm/WpsList`
- **报表** · id=277 · weight=29 · icon=DataInfo
  - **绩效报表** · id=287 · weight=3 · icon=
    - **老师绩效** — `/order/teacherPerformance` · id=286 · weight=4 · component=`./OrderModule/TeacherPerformance` · pageFieldType=`teacherPerformance`
    - **好评明细表** — `/order/goodReviewDetail` · id=288 · weight=3 · component=`./OrderModule/GoodReviewDetail`
    - **课时明细表** — `/order/classHoursDetail` · id=289 · weight=2 · component=`./OrderModule/ClassHoursDetail`
    - **课程业绩明细表** — `/order/coursePerformanceDetail` · id=290 · weight=1 · component=`./OrderModule/CoursePerformanceDetail`
  - **履约数据** · id=283 · weight=3 · icon=
    - **履约数据** — `/order/fulfillmentData` · id=284 · weight=1 · component=`./OrderModule/FulfillmentData` · pageFieldType=`fulfillmentDataDetail, fulfillmentDataSummary`
  - **业绩报表** · id=282 · weight=2 · icon=
    - **Studio业绩** — `/order/studioPerformance` · id=281 · weight=1 · component=`./OrderModule/StudioPerformance`
    - **Studio业绩(财务)** — `/order/studioPerformanceFinance` · id=293 · weight=0 · component=`./OrderModule/StudioPerformance`
  - **消费报表** · id=278 · weight=0 · icon=
    - **产品出库明细** — `/order/productOutboundDetail` · id=302 · weight=4 · component=`./OrderModule/ProductOutboundDetail`
    - **线上订单消费** — `/order/onlineOrderConsume` · id=301 · weight=3 · component=`./OrderModule/OnlineOrderConsume` · pageFieldType=`onlineOrderConsumeDetail, onlineOrderConsumeSummary`
    - **课程充值消费** — `/order/studioCourseRechargeConsume` · id=280 · weight=2 · component=`./OrderModule/StudioCourseRechargeConsume`
    - **产品充值消费** — `/order/studioProductRechargeConsume` · id=279 · weight=1 · component=`./OrderModule/StudioProductRechargeConsume`
- **设置 ** · id=60 · weight=28 · icon=SettingIcon
  - **开发配置** · id=294 · weight=99 · icon=
    - **开发参数配置** — `/systemModule/developerParamConfig` · id=295 · weight=1 · component=`./SystemModule/DeveloperParamConfig`
  - **通知管理** — `/systemModule/notification` · id=296 · weight=50 · component=`./SystemModule/Notification`
  - **组织管理** · id=61 · weight=1 · icon=
    - **社群轮播** — `/marketingModule/bannerList` · id=256 · weight=1 · component=`./MarketingModule/BannerList`
    - **验证码** — `/systemModule/smsSetting` · id=221 · weight=1 · component=`./SystemModule/SmsSetting`
    - **部门管理** — `/systemModule/warbandDepartment` · id=64 · weight=1 · component=`./SystemModule/WarbandDepartment`
    - **账号管理** — `/systemModule/accountSetting` · id=62 · weight=1 · component=`./SystemModule/AccountSetting`

## 三、按钮权限（buttonList）

| code | name | desc |
|---|---|---|
| `ordermyDepartmentReservation:bulkRebooking` | 批量改约 | 按钮 |
| `overviewSettingList:exportCampusUser` | 导出门店客户 | 按钮 |
| `demandServiceVideo:batchMaintainTeacher` | 批量维护服务老师 | 按钮 |
| `orderOnlineList:syncXiaoEOrder` | 同步小鹅通订单 | 按钮 |
| `orderDouyinList:syncDouyinOrder` | 同步抖音订单 | 按钮 |
| `orderOnlineList:syncWorkEc` | 同步EC系统 | 按钮 |
| `fulfillmentData:updateOperator` | 修改履约操作人 | 按钮 |
| `orderList:cancelAsAdmin` | 取消订单(管理员) | 按钮 |
| `orderReservation:cancelReserve` | 预约取消 | 按钮 |
| `goods:viewHidden` | 查看隐藏商品 | 按钮 |
| `orderDouyinList:verifyList` | 线上核销列表口径 | 按钮 |
| `rechargeCampusRecord:updateReceiptNo` | 修改交易单号 | 门店充值金列表修改交易单号 |
| `orderMyCampus:reserve` | 预约 | 门店订单-预约按钮（履约组仅线上订单/非履约组仅线下订单） |

## 四、角色身份（roleIdentityList）

`admin`, `finance`, `storeManager`

## 五、布局与列偏好（沿用现有系统）

- 菜单来源：`tb_auth_access`，登录后由 `/auth/listLoginAdminAccess` 按角色过滤；
  前端路由仍在 `omni-synth-frontend/admin/config/router.config.js` 静态注册，`access_url` 必须与路由 `path` 一致。
- 菜单位置/折叠：`localStorage` 键 `omni-synth-admin-nav-layout`，展开记忆 `omni-synth-admin-nav-expanded`
  （源仓库原键带旧品牌前缀，复刻时统一替换为上述中性名）；
  详见 [`../../../../omni-synth-studio/docs/manuals/admin-menu-and-page-fields.md`](../../../../omni-synth-studio/docs/manuals/admin-menu-and-page-fields.md)。
- 列表自定义字段：`tb_admin_page_field_config`，键 `(admin_id, page_field_type)`；
  接口 `/common/adminPageField/{get,save,reset}AdminPageFieldConfig`。pageFieldType 注册表见上文手册。
