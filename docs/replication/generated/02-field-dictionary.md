# 字段字典（真实系统字段）

> 字段来源分三类，均标注在表中：
> 1. **前端列定义**：从 `pages/**/index.jsx` 的 `getColumns` 静态提取 `title → dataIndex`；
> 2. **线上接口字段**：`evidence/live-fields.json`，登录状态下调用列表接口后仅记录返回体字段名（不含业务数据）；
> 3. **后端 DTO/PO**：`generated/backend-controllers.json` 中控制器方法签名涉及的请求/响应类。
>
> 本字典不复写字段名，不做「更优命名」。复刻时字段以本表为准。

## 概览

### 概览 — `/overview`

- 前端组件：`./Overview`
- 前端列：`bizTypeLabel`(类型)；`auditStageLabel`(审核阶段)；`bizNo`(单号)；`campusName`(门店)；`customerName`(客户)；`amount`(金额)；`submitAdminName`(发起人)；`createTime`(发起时间)
- 使用接口：`GET /overview/admin/dashboard`；`GET /overview/admin/pendingTodos`
- 后端相关类型：`BaseResponse`

## 交易

### 门店订单 — `/order/orderMyList`

- 前端组件：`./OrderModule/OrderMyList` · pageFieldType：`orderMyList`
- 前端列：`username`(姓名)；`mobile`(手机)；`createTime`(订单时间)；`orderDesc`(订单信息)；`orderSn`(订单编号)；`thirdOrderSn`(第三方订单号)；`flowType`(流量类型)；`mobileTime`(手机号获取时间)；`goodsStatus`(商品状态)；`campusName`(门店)；`couponCode`(优惠券编号)；`balanceFee`(余额支付金额)；`useOrderBalance`(使用订单余额)；`thirdOrderTags`(订单备注)；`thirdFollowRemark`(跟进备注)；`followTime`(认领时间)；`couponDesc`(赠送优惠券信息)；`couponName`(优惠券名称)；`couponMoney`(优惠券金额)；`couponTime`(创建时间)；`rechargeDesc`(赠送充值金信息)；`rechargeMoney`(充值金名称)；`receiptNo`(交易单号)；`pictures`(充值截图)；`rechargeTime`(创建时间)；`userCouponDesc`(优惠券支付信息)；`orderType`(订单类型)；`addAdminName`(创建人)；`content`(订单描述)；`payFee`(应收)；`totalFee`(商品售价)；`realPayFee`(实收)；`status`(状态)；`payTime`(支付时间)；`verifyTime`(核销时间)；`checkAdminName`(复核人)；`checkTime`(复核时间)；`reserveFlag`(预约次数)；`id`(详情)
- 线上接口字段：`addAdminName`、`addOrderBalance`、`allDiscount`、`auditStage`、`balanceFee`、`campusId`、`campusName`、`cancelAdminId`、`cancelAdminName`、`cancelFlag`、`cancelRemark`、`cancelTime`、`cancelType`、`certificateImages`、`checkAdminName`、`checkRemark`、`checkTime`、`claimAdminId`、`claimAdminName`、`claimTime`、`content`、`contractFlag`、`couponCode`、`couponDesc`、`couponFee`、`createTime`、`delayFlag`、`departmentName`、`discount`、`enterAdminId`、`expressPrice`、`financeCheckAdminId`、`financeCheckAdminName`、`financeCheckRemark`、`financeCheckTime`、`flowType`、`followTime`、`goodsAmount`、`goodsId`、`goodsStatus`、`handlingFee`、`id`、`invalidFlag`、`kolFee`、`merchantNetProceeds`、`mobile`、`mobileTime`、`notReserveGoodsFlag`、`operationStatus`、`orderDate`、`orderDesc`、`orderSn`、`orderSource`、`orderType`、`otherThirdOrderSn`、`payDiscount`、`payFee`、`payTime`、`payType`、`platformDiscount`、`platformSubsidy`、`profile`、`realPayFee`、`receiptNo`、`receivableFee`、`rechargeDesc`、`remainFlag`、`remainMoney`、`remainReserveAmount`、`remark`、`reserveAdminName`、`reserveCampusName`、`reserveDate`、`reserveEndTime`、`reserveFlag`、`reserveFrom`、`reserveStartTime`、`reserveTeacherName`、`reserveTeacherProfile`、`status`、`storeCheckAdminId`、`storeCheckAdminName`、`storeCheckRemark`、`storeCheckTime`、`teacherId`、`thirdFollowRemark`、`thirdOrderId`、`thirdOrderSn`、`thirdOrderTags`、`thirdVerifyTime`、`totalFee`、`totalReserveAmount`、`useOrderBalance`、`userCouponDesc`、`userId`、`userRealPay`、`username`、`verifyTime`
- 使用接口：`GET /order/admin/listMyOrder`；`POST /order/admin/exportMyOrder`

### 门店订单. — `/order/orderMyCampus`

- 前端组件：`./OrderModule/OrderList` · pageFieldType：`orderList`
- 前端列：`username`(姓名)；`mobile`(手机)；`createTime`(订单时间)；`orderDesc`(订单信息)；`orderSn`(订单编号)；`thirdOrderSn`(第三方订单号)；`flowType`(流量类型)；`mobileTime`(手机号获取时间)；`goodsStatus`(商品状态)；`thirdVerifyTime`(三方核销时间)；`campusName`(门店)；`orderSource`(订单来源)；`notReserveGoodsFlag`(是否化妆品订单)；`couponMoney`(优惠券金额)；`balanceFee`(余额支付金额)；`useOrderBalance`(使用订单余额)；`couponDesc`(赠送优惠券信息)；`couponName`(优惠券名称)；`couponCode`(优惠券码)；`couponTime`(创建时间)；`rechargeDesc`(赠送充值金信息)；`rechargeMoney`(充值金名称)；`receiptNo`(交易单号)；`pictures`(充值截图)；`rechargeTime`(创建时间)；`userCouponDesc`(优惠券支付信息)；`orderType`(订单类型)；`addAdminName`(创建人)；`thirdOrderTags`(订单备注)；`content`(订单描述)；`thirdFollowRemark`(履约订单备注)；`followTime`(认领时间)；`payFee`(应收)；`totalFee`(商品售价)；`realPayFee`(实收)；`userRealPay`(用户实付)；`platformSubsidy`(支付优惠)；`payDiscount`(平台补贴)；`kolFee`(达人佣金)；`handlingFee`(手续费)；`merchantNetProceeds`(商家收入)；`status`(状态)；`payTime`(支付时间)；`verifyTime`(核销时间)；`checkAdminName`(复核人)；`auditStage`(审核阶段)；`checkTime`(复核时间)；`reserveFlag`(预约次数)；`id`(详情)
- 线上接口字段：`addAdminName`、`addOrderBalance`、`allDiscount`、`auditStage`、`balanceFee`、`campusId`、`campusName`、`cancelAdminId`、`cancelAdminName`、`cancelFlag`、`cancelRemark`、`cancelTime`、`cancelType`、`certificateImages`、`checkAdminName`、`checkRemark`、`checkTime`、`claimAdminId`、`claimAdminName`、`claimTime`、`content`、`contractFlag`、`couponCode`、`couponDesc`、`couponFee`、`createTime`、`delayFlag`、`departmentName`、`departmentOrder`、`discount`、`enterAdminId`、`expressPrice`、`financeCheckAdminId`、`financeCheckAdminName`、`financeCheckRemark`、`financeCheckTime`、`flowType`、`followTime`、`goodsAmount`、`goodsId`、`goodsStatus`、`handlingFee`、`id`、`invalidFlag`、`kolFee`、`leaderName`、`merchantNetProceeds`、`mobile`、`mobileTime`、`notReserveGoodsFlag`、`operationStatus`、`orderDate`、`orderDesc`、`orderSn`、`orderSource`、`orderType`、`otherThirdOrderSn`、`parentDepartmentId`、`payDiscount`、`payFee`、`payTime`、`payType`、`platformDiscount`、`platformSubsidy`、`profile`、`realPayFee`、`receiptNo`、`receivableFee`、`rechargeDesc`、`remainFlag`、`remainMoney`、`remainReserveAmount`、`remark`、`reserveAdminName`、`reserveCampusName`、`reserveDate`、`reserveEndTime`、`reserveFlag`、`reserveFrom`、`reserveStartTime`、`reserveTeacherName`、`reserveTeacherProfile`、`status`、`storeCheckAdminId`、`storeCheckAdminName`、`storeCheckRemark`、`storeCheckTime`、`teacherId`、`thirdFollowRemark`、`thirdOrderId`、`thirdOrderSn`、`thirdOrderTags`、`thirdVerifyTime`、`totalFee`、`totalReserveAmount`、`useOrderBalance`、`userCouponDesc`、`userId`、`userRealPay`、`username`、`verifyTime`
- 使用接口：`GET /order/admin/searchOrder`；`POST /order/admin/exportUserOrder`；`GET /teach/campus/getCampusDetail`；`POST /order/admin/invalidCheckOrder`；`GET /department/listDepartment`
- 后端相关类型：`AppCampusDetailResponse`、`AppDepartmentResponse`、`BaseResponse`

### 线上核销订单 — `/order/orderDouyinList`

- 前端组件：`./OrderModule/OrderList` · pageFieldType：`orderList`
- 前端列：`username`(姓名)；`mobile`(手机)；`createTime`(订单时间)；`orderDesc`(订单信息)；`orderSn`(订单编号)；`thirdOrderSn`(第三方订单号)；`flowType`(流量类型)；`mobileTime`(手机号获取时间)；`goodsStatus`(商品状态)；`thirdVerifyTime`(三方核销时间)；`campusName`(门店)；`orderSource`(订单来源)；`notReserveGoodsFlag`(是否化妆品订单)；`couponMoney`(优惠券金额)；`balanceFee`(余额支付金额)；`useOrderBalance`(使用订单余额)；`couponDesc`(赠送优惠券信息)；`couponName`(优惠券名称)；`couponCode`(优惠券码)；`couponTime`(创建时间)；`rechargeDesc`(赠送充值金信息)；`rechargeMoney`(充值金名称)；`receiptNo`(交易单号)；`pictures`(充值截图)；`rechargeTime`(创建时间)；`userCouponDesc`(优惠券支付信息)；`orderType`(订单类型)；`addAdminName`(创建人)；`thirdOrderTags`(订单备注)；`content`(订单描述)；`thirdFollowRemark`(履约订单备注)；`followTime`(认领时间)；`payFee`(应收)；`totalFee`(商品售价)；`realPayFee`(实收)；`userRealPay`(用户实付)；`platformSubsidy`(支付优惠)；`payDiscount`(平台补贴)；`kolFee`(达人佣金)；`handlingFee`(手续费)；`merchantNetProceeds`(商家收入)；`status`(状态)；`payTime`(支付时间)；`verifyTime`(核销时间)；`checkAdminName`(复核人)；`auditStage`(审核阶段)；`checkTime`(复核时间)；`reserveFlag`(预约次数)；`id`(详情)
- 线上接口字段：`addAdminName`、`addOrderBalance`、`allDiscount`、`auditStage`、`balanceFee`、`campusId`、`campusName`、`cancelAdminId`、`cancelAdminName`、`cancelFlag`、`cancelRemark`、`cancelTime`、`cancelType`、`certificateImages`、`checkAdminName`、`checkRemark`、`checkTime`、`claimAdminId`、`claimAdminName`、`claimTime`、`content`、`contractFlag`、`couponCode`、`couponDesc`、`couponFee`、`createTime`、`delayFlag`、`departmentName`、`departmentOrder`、`discount`、`enterAdminId`、`expressPrice`、`financeCheckAdminId`、`financeCheckAdminName`、`financeCheckRemark`、`financeCheckTime`、`flowType`、`followTime`、`goodsAmount`、`goodsId`、`goodsStatus`、`handlingFee`、`id`、`invalidFlag`、`kolFee`、`leaderName`、`merchantNetProceeds`、`mobile`、`mobileTime`、`notReserveGoodsFlag`、`operationStatus`、`orderDate`、`orderDesc`、`orderSn`、`orderSource`、`orderType`、`otherThirdOrderSn`、`parentDepartmentId`、`payDiscount`、`payFee`、`payTime`、`payType`、`platformDiscount`、`platformSubsidy`、`profile`、`realPayFee`、`receiptNo`、`receivableFee`、`rechargeDesc`、`remainFlag`、`remainMoney`、`remainReserveAmount`、`remark`、`reserveAdminName`、`reserveCampusName`、`reserveDate`、`reserveEndTime`、`reserveFlag`、`reserveFrom`、`reserveStartTime`、`reserveTeacherName`、`reserveTeacherProfile`、`status`、`storeCheckAdminId`、`storeCheckAdminName`、`storeCheckRemark`、`storeCheckTime`、`teacherId`、`thirdFollowRemark`、`thirdOrderId`、`thirdOrderSn`、`thirdOrderTags`、`thirdVerifyTime`、`totalFee`、`totalReserveAmount`、`useOrderBalance`、`userCouponDesc`、`userId`、`userRealPay`、`username`、`verifyTime`
- 使用接口：`GET /order/admin/searchOrder`；`POST /order/admin/exportUserOrder`；`GET /teach/campus/getCampusDetail`；`POST /order/admin/invalidCheckOrder`；`GET /department/listDepartment`
- 后端相关类型：`AppCampusDetailResponse`、`AppDepartmentResponse`、`BaseResponse`

### 化妆品订单 — `/order/orderReserveGoodsList`

- 前端组件：`./OrderModule/OrderList` · pageFieldType：`orderList`
- 前端列：`username`(姓名)；`mobile`(手机)；`createTime`(订单时间)；`orderDesc`(订单信息)；`orderSn`(订单编号)；`thirdOrderSn`(第三方订单号)；`flowType`(流量类型)；`mobileTime`(手机号获取时间)；`goodsStatus`(商品状态)；`thirdVerifyTime`(三方核销时间)；`campusName`(门店)；`orderSource`(订单来源)；`notReserveGoodsFlag`(是否化妆品订单)；`couponMoney`(优惠券金额)；`balanceFee`(余额支付金额)；`useOrderBalance`(使用订单余额)；`couponDesc`(赠送优惠券信息)；`couponName`(优惠券名称)；`couponCode`(优惠券码)；`couponTime`(创建时间)；`rechargeDesc`(赠送充值金信息)；`rechargeMoney`(充值金名称)；`receiptNo`(交易单号)；`pictures`(充值截图)；`rechargeTime`(创建时间)；`userCouponDesc`(优惠券支付信息)；`orderType`(订单类型)；`addAdminName`(创建人)；`thirdOrderTags`(订单备注)；`content`(订单描述)；`thirdFollowRemark`(履约订单备注)；`followTime`(认领时间)；`payFee`(应收)；`totalFee`(商品售价)；`realPayFee`(实收)；`userRealPay`(用户实付)；`platformSubsidy`(支付优惠)；`payDiscount`(平台补贴)；`kolFee`(达人佣金)；`handlingFee`(手续费)；`merchantNetProceeds`(商家收入)；`status`(状态)；`payTime`(支付时间)；`verifyTime`(核销时间)；`checkAdminName`(复核人)；`auditStage`(审核阶段)；`checkTime`(复核时间)；`reserveFlag`(预约次数)；`id`(详情)
- 线上接口字段：`addAdminName`、`addOrderBalance`、`allDiscount`、`auditStage`、`balanceFee`、`campusId`、`campusName`、`cancelAdminId`、`cancelAdminName`、`cancelFlag`、`cancelRemark`、`cancelTime`、`cancelType`、`certificateImages`、`checkAdminName`、`checkRemark`、`checkTime`、`claimAdminId`、`claimAdminName`、`claimTime`、`content`、`contractFlag`、`couponCode`、`couponDesc`、`couponFee`、`createTime`、`delayFlag`、`departmentName`、`departmentOrder`、`discount`、`enterAdminId`、`expressPrice`、`financeCheckAdminId`、`financeCheckAdminName`、`financeCheckRemark`、`financeCheckTime`、`flowType`、`followTime`、`goodsAmount`、`goodsId`、`goodsStatus`、`handlingFee`、`id`、`invalidFlag`、`kolFee`、`leaderName`、`merchantNetProceeds`、`mobile`、`mobileTime`、`notReserveGoodsFlag`、`operationStatus`、`orderDate`、`orderDesc`、`orderSn`、`orderSource`、`orderType`、`otherThirdOrderSn`、`parentDepartmentId`、`payDiscount`、`payFee`、`payTime`、`payType`、`platformDiscount`、`platformSubsidy`、`profile`、`realPayFee`、`receiptNo`、`receivableFee`、`rechargeDesc`、`remainFlag`、`remainMoney`、`remainReserveAmount`、`remark`、`reserveAdminName`、`reserveCampusName`、`reserveDate`、`reserveEndTime`、`reserveFlag`、`reserveFrom`、`reserveStartTime`、`reserveTeacherName`、`reserveTeacherProfile`、`status`、`storeCheckAdminId`、`storeCheckAdminName`、`storeCheckRemark`、`storeCheckTime`、`teacherId`、`thirdFollowRemark`、`thirdOrderId`、`thirdOrderSn`、`thirdOrderTags`、`thirdVerifyTime`、`totalFee`、`totalReserveAmount`、`useOrderBalance`、`userCouponDesc`、`userId`、`userRealPay`、`username`、`verifyTime`
- 使用接口：`GET /order/admin/searchOrder`；`POST /order/admin/exportUserOrder`；`GET /teach/campus/getCampusDetail`；`POST /order/admin/invalidCheckOrder`；`GET /department/listDepartment`
- 后端相关类型：`AppCampusDetailResponse`、`AppDepartmentResponse`、`BaseResponse`

### 充值金列表 — `/order/rechargeRecord`

- 前端组件：`./OrderModule/RechargeRecord`
- 前端列：`username`(用户姓名)；`mobile`(手机号)；`rechargeMoney`(充值金额)；`payStage`(款项类型)；`payType`(支付方式)；`serialNo`(流水号)；`receiptNo`(交易单号)；`campusName`(门店名称)；`pictures`(充值截图)；`status`(状态)；`createAdminName`(发放人)；`payTime`(付款时间)；`createTime`(创建时间)；`fromDesc`(来源信息)；`id`(审核)
- 线上接口字段：`auditStage`、`campusId`、`campusName`、`checkAdminName`、`checkRemark`、`checkTime`、`createAdminId`、`createAdminName`、`createTime`、`financeCheckAdminId`、`financeCheckAdminName`、`financeCheckRemark`、`financeCheckTime`、`fromDesc`、`fromOrderSn`、`id`、`mobile`、`payStage`、`payTime`、`payType`、`pictures`、`receiptNo`、`rechargeMoney`、`serialNo`、`status`、`storeCheckAdminId`、`storeCheckAdminName`、`storeCheckRemark`、`storeCheckTime`、`username`
- 使用接口：`GET /order/admin/listRechargeRecord`；`POST /order/admin/exportRechargeRecord`；`GET /teach/campus/getCampusDetail`；`POST /order/admin/invalidUserRecharge`；`POST /order/admin/updateRechargeReceiptNo`
- 后端相关类型：`AppCampusDetailResponse`、`AppUpdateRechargeReceiptNoRequest`、`BaseEmptyResponse`、`BaseResponse`、`HttpServletRequest`

### 线上订单 — `/order/orderOnlineList`

- 前端组件：`./OrderModule/ThirdOrder`
- 前端列：`id`(操作)；`thirdOrderSn`(三方订单编号)；`thirdGoodsName`(三方商品名称)；`thirdGoodsId`(三方商品关联Id)；`thirdPayFee`(三方支付金额)；`thirdUsername`(三方客户姓名)；`thirdUserMobile`(三方手机号码)；`flowType`(流量类型)；`thirdOrderStatus`(三方订单状态)；`thirdCampusName`(三方门店信息)；`thirdOrderCreateTime`(三方订单创建时间)；`mobileTime`(手机号获取时间)；`followTime`(跟进时间)；`thirdOrderTags`(订单备注)；`followRemark`(跟进备注)；`thirdRefundTime`(退款时间)；`thirdRefundRemark`(退款备注)；`thirdVerifyTime`(核销时间)；`thirdVerifyPlatform`(核销类型)；`thirdVerifyRemark`(核销备注)；`reserveAdminName`(操作员工)；`reserveCreateTime`(操作时间)；`orderSn`(系统订单编号)；`totalReserveAmount`(总预约次数)；`remainReserveAmount`(剩余次数)；`username`(系统用户姓名)；`profile`(头像)；`followAdminName`(跟进人姓名)；`goodsName`(系统商品名称)；`createTime`(创建时间)；`followFlag`(是否跟进)；`thirdRefundFlag`(是否退款)；`thirdVerifyFlag`(是否核销)
- 线上接口字段：`adminName`、`allDiscount`、`bindQywxFlag`、`cancelFlag`、`changeRemark`、`checkAdminId`、`checkAdminName`、`checkRemark`、`checkStatus`、`checkTime`、`couponDesc`、`couponFee`、`createTime`、`delayFlag`、`departmentName`、`departmentOrder`、`endTime`、`flowType`、`followAdminName`、`followFlag`、`followRemark`、`followTime`、`goodsName`、`handlingFee`、`id`、`kolFee`、`leaderName`、`merchantNetProceeds`、`mobile`、`nickname`、`operationStatus`、`orderId`、`orderSn`、`parentDepartmentId`、`payDiscount`、`payTime`、`personalDeduct`、`personalFlag`、`platform`、`platformDiscount`、`platformSubsidy`、`profile`、`rechargeDesc`、`remainFee`、`remainReserveAmount`、`reserveAdminName`、`reserveCampusName`、`reserveCreateTime`、`reserveFee`、`reserveFrom`、`reserveGoodsName`、`reserveTeacherName`、`reserveTeacherProfile`、`reviewImageUrl`、`scheduleDate`、`startTime`、`thirdCampusName`、`thirdGoodsId`、`thirdGoodsName`、`thirdOrderCreateTime`、`thirdOrderId`、`thirdOrderSn`、`thirdOrderStatus`、`thirdOrderTags`、`thirdOriPayFee`、`thirdPayFee`、`thirdRefundFlag`、`thirdRefundRemark`、`thirdRefundTime`、`thirdUserMobile`、`thirdUsername`、`thirdVerifyAdminName`、`thirdVerifyFlag`、`thirdVerifyPlatform`、`thirdVerifyRemark`、`thirdVerifyTime`、`totalPayFee`、`totalReserveAmount`、`userCouponDesc`、`userId`、`userRealPay`、`username`
- 使用接口：`GET /order/admin/listUserOrderReserve`；`POST /order/admin/cancelReverse`；`GET /order/admin/searchThirdOrder`；`POST /order/admin/exportThirdOrder`；`GET /department/listDepartment`
- 后端相关类型：`AppDepartmentResponse`、`BaseResponse`

### 门店充值金列表 — `/order/rechargeCampusRecord`

- 前端组件：`./OrderModule/RechargeRecord`
- 前端列：`username`(用户姓名)；`mobile`(手机号)；`rechargeMoney`(充值金额)；`payStage`(款项类型)；`payType`(支付方式)；`serialNo`(流水号)；`receiptNo`(交易单号)；`campusName`(门店名称)；`pictures`(充值截图)；`status`(状态)；`createAdminName`(发放人)；`payTime`(付款时间)；`createTime`(创建时间)；`fromDesc`(来源信息)；`id`(审核)
- 线上接口字段：`auditStage`、`campusId`、`campusName`、`checkAdminName`、`checkRemark`、`checkTime`、`createAdminId`、`createAdminName`、`createTime`、`financeCheckAdminId`、`financeCheckAdminName`、`financeCheckRemark`、`financeCheckTime`、`fromDesc`、`fromOrderSn`、`id`、`mobile`、`payStage`、`payTime`、`payType`、`pictures`、`receiptNo`、`rechargeMoney`、`serialNo`、`status`、`storeCheckAdminId`、`storeCheckAdminName`、`storeCheckRemark`、`storeCheckTime`、`username`
- 使用接口：`GET /order/admin/listRechargeRecord`；`POST /order/admin/exportRechargeRecord`；`GET /teach/campus/getCampusDetail`；`POST /order/admin/invalidUserRecharge`；`POST /order/admin/updateRechargeReceiptNo`
- 后端相关类型：`AppCampusDetailResponse`、`AppUpdateRechargeReceiptNoRequest`、`BaseEmptyResponse`、`BaseResponse`、`HttpServletRequest`

### 订单 — `/order/orderList`

- 前端组件：`./OrderModule/OrderList` · pageFieldType：`orderList`
- 前端列：`username`(姓名)；`mobile`(手机)；`createTime`(订单时间)；`orderDesc`(订单信息)；`orderSn`(订单编号)；`thirdOrderSn`(第三方订单号)；`flowType`(流量类型)；`mobileTime`(手机号获取时间)；`goodsStatus`(商品状态)；`thirdVerifyTime`(三方核销时间)；`campusName`(门店)；`orderSource`(订单来源)；`notReserveGoodsFlag`(是否化妆品订单)；`couponMoney`(优惠券金额)；`balanceFee`(余额支付金额)；`useOrderBalance`(使用订单余额)；`couponDesc`(赠送优惠券信息)；`couponName`(优惠券名称)；`couponCode`(优惠券码)；`couponTime`(创建时间)；`rechargeDesc`(赠送充值金信息)；`rechargeMoney`(充值金名称)；`receiptNo`(交易单号)；`pictures`(充值截图)；`rechargeTime`(创建时间)；`userCouponDesc`(优惠券支付信息)；`orderType`(订单类型)；`addAdminName`(创建人)；`thirdOrderTags`(订单备注)；`content`(订单描述)；`thirdFollowRemark`(履约订单备注)；`followTime`(认领时间)；`payFee`(应收)；`totalFee`(商品售价)；`realPayFee`(实收)；`userRealPay`(用户实付)；`platformSubsidy`(支付优惠)；`payDiscount`(平台补贴)；`kolFee`(达人佣金)；`handlingFee`(手续费)；`merchantNetProceeds`(商家收入)；`status`(状态)；`payTime`(支付时间)；`verifyTime`(核销时间)；`checkAdminName`(复核人)；`auditStage`(审核阶段)；`checkTime`(复核时间)；`reserveFlag`(预约次数)；`id`(详情)
- 线上接口字段：`addAdminName`、`addOrderBalance`、`allDiscount`、`auditStage`、`balanceFee`、`campusId`、`campusName`、`cancelAdminId`、`cancelAdminName`、`cancelFlag`、`cancelRemark`、`cancelTime`、`cancelType`、`certificateImages`、`checkAdminName`、`checkRemark`、`checkTime`、`claimAdminId`、`claimAdminName`、`claimTime`、`content`、`contractFlag`、`couponCode`、`couponDesc`、`couponFee`、`createTime`、`delayFlag`、`departmentName`、`departmentOrder`、`discount`、`enterAdminId`、`expressPrice`、`financeCheckAdminId`、`financeCheckAdminName`、`financeCheckRemark`、`financeCheckTime`、`flowType`、`followTime`、`goodsAmount`、`goodsId`、`goodsStatus`、`handlingFee`、`id`、`invalidFlag`、`kolFee`、`leaderName`、`merchantNetProceeds`、`mobile`、`mobileTime`、`notReserveGoodsFlag`、`operationStatus`、`orderDate`、`orderDesc`、`orderSn`、`orderSource`、`orderType`、`otherThirdOrderSn`、`parentDepartmentId`、`payDiscount`、`payFee`、`payTime`、`payType`、`platformDiscount`、`platformSubsidy`、`profile`、`realPayFee`、`receiptNo`、`receivableFee`、`rechargeDesc`、`remainFlag`、`remainMoney`、`remainReserveAmount`、`remark`、`reserveAdminName`、`reserveCampusName`、`reserveDate`、`reserveEndTime`、`reserveFlag`、`reserveFrom`、`reserveStartTime`、`reserveTeacherName`、`reserveTeacherProfile`、`status`、`storeCheckAdminId`、`storeCheckAdminName`、`storeCheckRemark`、`storeCheckTime`、`teacherId`、`thirdFollowRemark`、`thirdOrderId`、`thirdOrderSn`、`thirdOrderTags`、`thirdVerifyTime`、`totalFee`、`totalReserveAmount`、`useOrderBalance`、`userCouponDesc`、`userId`、`userRealPay`、`username`、`verifyTime`
- 使用接口：`GET /order/admin/searchOrder`；`POST /order/admin/exportUserOrder`；`GET /teach/campus/getCampusDetail`；`POST /order/admin/invalidCheckOrder`；`GET /department/listDepartment`
- 后端相关类型：`AppCampusDetailResponse`、`AppDepartmentResponse`、`BaseResponse`

### 门店转单记录 — `/order/campusTransferRecord`

- 前端组件：`./OrderModule/CampusTransferRecord`
- 前端列：`username`(姓名)；`mobile`(手机号)；`resOrderCampusName`(订单门店)；`reserverToCampusName`(预约门店)；`scheduleDate`(预约日期)；`startTime`(开始时间)；`endTime`(结束时间)；`reserveFee`(课消金额)
- 线上接口字段：`endTime`、`id`、`mobile`、`resOrderCampusId`、`resOrderCampusName`、`reserveFee`、`reserverToCampusId`、`reserverToCampusName`、`scheduleDate`、`startTime`、`userId`、`username`
- 使用接口：`GET /order/admin/listUserTransferOrderLog`；`POST /order/admin/exportUserTransferOrderLog`

### 查优惠券 — `/order/userCouponQuery`

- 前端组件：`./OrderModule/UserCouponQuery` · pageFieldType：`userCouponQuery`
- 前端列：`couponName`(券名称)；`couponCode`(券码)；`couponMoney`(面额)；`username`(归属用户)；`mobile`(归属手机)；`campusName`(门店)；`enterStatus`(审核状态)；`status`(使用状态)；`expireDate`(有效期)；`useUsername`(使用人)；`useMobile`(使用人手机)；`useOrderSn`(使用订单)；`useTime`(使用时间)；`remark`(备注)；`createTime`(录入时间)
- 线上接口字段：`address`、`campusId`、`campusName`、`cityCode`、`cityName`、`couponCode`、`couponMoney`、`couponName`、`createTime`、`districtCode`、`districtName`、`enterRecordId`、`enterStatus`、`expireDate`、`fromDesc`、`fullAddress`、`id`、`lat`、`lnt`、`mobile`、`payment`、`phone`、`profile`、`provinceCode`、`provinceName`、`remark`、`sortOrder`、`status`、`useDesc`、`useMobile`、`useOrderSn`、`useProfile`、`useTime`、`useUsername`、`userId`、`username`
- 使用接口：`GET /teach/campus/listCampus`；`GET /user/admin/queryUserCoupon`
- 后端相关类型：`AppCampusResponse`、`AppListUserCouponResponse`、`BaseResponse`

### 预约课程创建 — `/order/orderEnterList`

- 前端组件：`./OrderModule/OrderList` · pageFieldType：`orderList`
- 前端列：`username`(姓名)；`mobile`(手机)；`createTime`(订单时间)；`orderDesc`(订单信息)；`orderSn`(订单编号)；`thirdOrderSn`(第三方订单号)；`flowType`(流量类型)；`mobileTime`(手机号获取时间)；`goodsStatus`(商品状态)；`thirdVerifyTime`(三方核销时间)；`campusName`(门店)；`orderSource`(订单来源)；`notReserveGoodsFlag`(是否化妆品订单)；`couponMoney`(优惠券金额)；`balanceFee`(余额支付金额)；`useOrderBalance`(使用订单余额)；`couponDesc`(赠送优惠券信息)；`couponName`(优惠券名称)；`couponCode`(优惠券码)；`couponTime`(创建时间)；`rechargeDesc`(赠送充值金信息)；`rechargeMoney`(充值金名称)；`receiptNo`(交易单号)；`pictures`(充值截图)；`rechargeTime`(创建时间)；`userCouponDesc`(优惠券支付信息)；`orderType`(订单类型)；`addAdminName`(创建人)；`thirdOrderTags`(订单备注)；`content`(订单描述)；`thirdFollowRemark`(履约订单备注)；`followTime`(认领时间)；`payFee`(应收)；`totalFee`(商品售价)；`realPayFee`(实收)；`userRealPay`(用户实付)；`platformSubsidy`(支付优惠)；`payDiscount`(平台补贴)；`kolFee`(达人佣金)；`handlingFee`(手续费)；`merchantNetProceeds`(商家收入)；`status`(状态)；`payTime`(支付时间)；`verifyTime`(核销时间)；`checkAdminName`(复核人)；`auditStage`(审核阶段)；`checkTime`(复核时间)；`reserveFlag`(预约次数)；`id`(详情)
- 线上接口字段：`addAdminName`、`addOrderBalance`、`allDiscount`、`auditStage`、`balanceFee`、`campusId`、`campusName`、`cancelAdminId`、`cancelAdminName`、`cancelFlag`、`cancelRemark`、`cancelTime`、`cancelType`、`certificateImages`、`checkAdminName`、`checkRemark`、`checkTime`、`claimAdminId`、`claimAdminName`、`claimTime`、`content`、`contractFlag`、`couponCode`、`couponDesc`、`couponFee`、`createTime`、`delayFlag`、`departmentName`、`departmentOrder`、`discount`、`enterAdminId`、`expressPrice`、`financeCheckAdminId`、`financeCheckAdminName`、`financeCheckRemark`、`financeCheckTime`、`flowType`、`followTime`、`goodsAmount`、`goodsId`、`goodsStatus`、`handlingFee`、`id`、`invalidFlag`、`kolFee`、`leaderName`、`merchantNetProceeds`、`mobile`、`mobileTime`、`notReserveGoodsFlag`、`operationStatus`、`orderDate`、`orderDesc`、`orderSn`、`orderSource`、`orderType`、`otherThirdOrderSn`、`parentDepartmentId`、`payDiscount`、`payFee`、`payTime`、`payType`、`platformDiscount`、`platformSubsidy`、`profile`、`realPayFee`、`receiptNo`、`receivableFee`、`rechargeDesc`、`remainFlag`、`remainMoney`、`remainReserveAmount`、`remark`、`reserveAdminName`、`reserveCampusName`、`reserveDate`、`reserveEndTime`、`reserveFlag`、`reserveFrom`、`reserveStartTime`、`reserveTeacherName`、`reserveTeacherProfile`、`status`、`storeCheckAdminId`、`storeCheckAdminName`、`storeCheckRemark`、`storeCheckTime`、`teacherId`、`thirdFollowRemark`、`thirdOrderId`、`thirdOrderSn`、`thirdOrderTags`、`thirdVerifyTime`、`totalFee`、`totalReserveAmount`、`useOrderBalance`、`userCouponDesc`、`userId`、`userRealPay`、`username`、`verifyTime`
- 使用接口：`GET /order/admin/searchOrder`；`POST /order/admin/exportUserOrder`；`GET /teach/campus/getCampusDetail`；`POST /order/admin/invalidCheckOrder`；`GET /department/listDepartment`
- 后端相关类型：`AppCampusDetailResponse`、`AppDepartmentResponse`、`BaseResponse`

### 门店预约列表. — `/order/orderCampusReservation`

- 前端组件：`./OrderModule/OrderReservation`
- 前端列：`orderSn`(订单编号)；`thirdOrderSn`(三方订单号)；`thirdOrderStatus`(三方订单状态)；`username`(姓名)；`mobile`(手机)；`reserveFrom`(预约人)；`reserveGoodsName`(预约商品)；`totalReserveAmount`(总预约次数)；`remainReserveAmount`(剩余次数)；`totalPayFee`(总金额)；`reserveFee`(消课金额)；`remainFee`(剩余金额)；`reserveCampusName`(预约门店)；`reserveTeacherName`(预约老师)；`personalFlag`(是否私教课)；`checkTime`(预约时间)；`userCouponDesc`(使用优惠券信息)；`couponName`(优惠券名称)；`couponCode`(优惠券码)；`couponMoney`(优惠券金额)；`couponTime`(创建时间)；`couponFee`(优惠券金额)；`reserveAdminName`(操作员工)；`checkStatus`(店长审核)；`checkAdminName`(审核人)；`createTime`(操作时间)；`thirdVerifyTime`(核销时间)；`thirdOrderTags`(订单备注)；`followRemark`(跟进备注)；`id`(详情)
- 线上接口字段：`adminName`、`bindQywxFlag`、`cancelFlag`、`changeRemark`、`checkAdminId`、`checkAdminName`、`checkRemark`、`checkStatus`、`checkTime`、`couponDesc`、`couponFee`、`createTime`、`delayFlag`、`endTime`、`followRemark`、`id`、`mobile`、`nickname`、`orderId`、`orderSn`、`personalDeduct`、`personalFlag`、`profile`、`rechargeDesc`、`remainFee`、`remainReserveAmount`、`reserveAdminName`、`reserveCampusName`、`reserveFee`、`reserveFrom`、`reserveGoodsName`、`reserveTeacherName`、`reserveTeacherProfile`、`reviewImageUrl`、`scheduleDate`、`startTime`、`thirdOrderId`、`thirdOrderSn`、`thirdOrderStatus`、`thirdOrderTags`、`thirdVerifyTime`、`totalPayFee`、`totalReserveAmount`、`userCouponDesc`、`userId`、`username`
- 使用接口：`GET /order/admin/listUserOrderReserve`；`POST /order/admin/cancelReverse`；`POST /order/admin/exportUserOrderReserve`

### 预约列表 — `/order/orderReservation`

- 前端组件：`./OrderModule/OrderReservation`
- 前端列：`orderSn`(订单编号)；`thirdOrderSn`(三方订单号)；`thirdOrderStatus`(三方订单状态)；`username`(姓名)；`mobile`(手机)；`reserveFrom`(预约人)；`reserveGoodsName`(预约商品)；`totalReserveAmount`(总预约次数)；`remainReserveAmount`(剩余次数)；`totalPayFee`(总金额)；`reserveFee`(消课金额)；`remainFee`(剩余金额)；`reserveCampusName`(预约门店)；`reserveTeacherName`(预约老师)；`personalFlag`(是否私教课)；`checkTime`(预约时间)；`userCouponDesc`(使用优惠券信息)；`couponName`(优惠券名称)；`couponCode`(优惠券码)；`couponMoney`(优惠券金额)；`couponTime`(创建时间)；`couponFee`(优惠券金额)；`reserveAdminName`(操作员工)；`checkStatus`(店长审核)；`checkAdminName`(审核人)；`createTime`(操作时间)；`thirdVerifyTime`(核销时间)；`thirdOrderTags`(订单备注)；`followRemark`(跟进备注)；`id`(详情)
- 线上接口字段：`adminName`、`bindQywxFlag`、`cancelFlag`、`changeRemark`、`checkAdminId`、`checkAdminName`、`checkRemark`、`checkStatus`、`checkTime`、`couponDesc`、`couponFee`、`createTime`、`delayFlag`、`endTime`、`followRemark`、`id`、`mobile`、`nickname`、`orderId`、`orderSn`、`personalDeduct`、`personalFlag`、`profile`、`rechargeDesc`、`remainFee`、`remainReserveAmount`、`reserveAdminName`、`reserveCampusName`、`reserveFee`、`reserveFrom`、`reserveGoodsName`、`reserveTeacherName`、`reserveTeacherProfile`、`reviewImageUrl`、`scheduleDate`、`startTime`、`thirdOrderId`、`thirdOrderSn`、`thirdOrderStatus`、`thirdOrderTags`、`thirdVerifyTime`、`totalPayFee`、`totalReserveAmount`、`userCouponDesc`、`userId`、`username`
- 使用接口：`GET /order/admin/listUserOrderReserve`；`POST /order/admin/cancelReverse`；`POST /order/admin/exportUserOrderReserve`

### 门店预约列表 — `/order/ordermyDepartmentReservation`

- 前端组件：`./OrderModule/OrderReservation`
- 前端列：`orderSn`(订单编号)；`thirdOrderSn`(三方订单号)；`thirdOrderStatus`(三方订单状态)；`username`(姓名)；`mobile`(手机)；`reserveFrom`(预约人)；`reserveGoodsName`(预约商品)；`totalReserveAmount`(总预约次数)；`remainReserveAmount`(剩余次数)；`totalPayFee`(总金额)；`reserveFee`(消课金额)；`remainFee`(剩余金额)；`reserveCampusName`(预约门店)；`reserveTeacherName`(预约老师)；`personalFlag`(是否私教课)；`checkTime`(预约时间)；`userCouponDesc`(使用优惠券信息)；`couponName`(优惠券名称)；`couponCode`(优惠券码)；`couponMoney`(优惠券金额)；`couponTime`(创建时间)；`couponFee`(优惠券金额)；`reserveAdminName`(操作员工)；`checkStatus`(店长审核)；`checkAdminName`(审核人)；`createTime`(操作时间)；`thirdVerifyTime`(核销时间)；`thirdOrderTags`(订单备注)；`followRemark`(跟进备注)；`id`(详情)
- 线上接口字段：`adminName`、`bindQywxFlag`、`cancelFlag`、`changeRemark`、`checkAdminId`、`checkAdminName`、`checkRemark`、`checkStatus`、`checkTime`、`couponDesc`、`couponFee`、`createTime`、`delayFlag`、`endTime`、`followRemark`、`id`、`mobile`、`nickname`、`orderId`、`orderSn`、`personalDeduct`、`personalFlag`、`profile`、`rechargeDesc`、`remainFee`、`remainReserveAmount`、`reserveAdminName`、`reserveCampusName`、`reserveFee`、`reserveFrom`、`reserveGoodsName`、`reserveTeacherName`、`reserveTeacherProfile`、`reviewImageUrl`、`scheduleDate`、`startTime`、`thirdOrderId`、`thirdOrderSn`、`thirdOrderStatus`、`thirdOrderTags`、`thirdVerifyTime`、`totalPayFee`、`totalReserveAmount`、`userCouponDesc`、`userId`、`username`
- 使用接口：`GET /order/admin/listUserOrderReserve`；`POST /order/admin/cancelReverse`；`POST /order/admin/exportUserOrderReserve`

### 客户列表 — `/order/thirdOrder`

- 前端组件：`./OrderModule/ThirdOrder`
- 前端列：`id`(操作)；`thirdOrderSn`(三方订单编号)；`thirdGoodsName`(三方商品名称)；`thirdGoodsId`(三方商品关联Id)；`thirdPayFee`(三方支付金额)；`thirdUsername`(三方客户姓名)；`thirdUserMobile`(三方手机号码)；`flowType`(流量类型)；`thirdOrderStatus`(三方订单状态)；`thirdCampusName`(三方门店信息)；`thirdOrderCreateTime`(三方订单创建时间)；`mobileTime`(手机号获取时间)；`followTime`(跟进时间)；`thirdOrderTags`(订单备注)；`followRemark`(跟进备注)；`thirdRefundTime`(退款时间)；`thirdRefundRemark`(退款备注)；`thirdVerifyTime`(核销时间)；`thirdVerifyPlatform`(核销类型)；`thirdVerifyRemark`(核销备注)；`reserveAdminName`(操作员工)；`reserveCreateTime`(操作时间)；`orderSn`(系统订单编号)；`totalReserveAmount`(总预约次数)；`remainReserveAmount`(剩余次数)；`username`(系统用户姓名)；`profile`(头像)；`followAdminName`(跟进人姓名)；`goodsName`(系统商品名称)；`createTime`(创建时间)；`followFlag`(是否跟进)；`thirdRefundFlag`(是否退款)；`thirdVerifyFlag`(是否核销)
- 线上接口字段：`adminName`、`allDiscount`、`bindQywxFlag`、`cancelFlag`、`changeRemark`、`checkAdminId`、`checkAdminName`、`checkRemark`、`checkStatus`、`checkTime`、`couponDesc`、`couponFee`、`createTime`、`delayFlag`、`departmentName`、`departmentOrder`、`endTime`、`flowType`、`followAdminName`、`followFlag`、`followRemark`、`followTime`、`goodsName`、`handlingFee`、`id`、`kolFee`、`leaderName`、`merchantNetProceeds`、`mobile`、`nickname`、`operationStatus`、`orderId`、`orderSn`、`parentDepartmentId`、`payDiscount`、`payTime`、`personalDeduct`、`personalFlag`、`platform`、`platformDiscount`、`platformSubsidy`、`profile`、`rechargeDesc`、`remainFee`、`remainReserveAmount`、`reserveAdminName`、`reserveCampusName`、`reserveCreateTime`、`reserveFee`、`reserveFrom`、`reserveGoodsName`、`reserveTeacherName`、`reserveTeacherProfile`、`reviewImageUrl`、`scheduleDate`、`startTime`、`thirdCampusName`、`thirdGoodsId`、`thirdGoodsName`、`thirdOrderCreateTime`、`thirdOrderId`、`thirdOrderSn`、`thirdOrderStatus`、`thirdOrderTags`、`thirdOriPayFee`、`thirdPayFee`、`thirdRefundFlag`、`thirdRefundRemark`、`thirdRefundTime`、`thirdUserMobile`、`thirdUsername`、`thirdVerifyAdminName`、`thirdVerifyFlag`、`thirdVerifyPlatform`、`thirdVerifyRemark`、`thirdVerifyTime`、`totalPayFee`、`totalReserveAmount`、`userCouponDesc`、`userId`、`userRealPay`、`username`
- 使用接口：`GET /order/admin/listUserOrderReserve`；`POST /order/admin/cancelReverse`；`GET /order/admin/searchThirdOrder`；`POST /order/admin/exportThirdOrder`；`GET /department/listDepartment`
- 后端相关类型：`AppDepartmentResponse`、`BaseResponse`

### 未认领订单 — `/order/thirdfollowList`

- 前端组件：`./OrderModule/ThirdOrder`
- 前端列：`id`(操作)；`thirdOrderSn`(三方订单编号)；`thirdGoodsName`(三方商品名称)；`thirdGoodsId`(三方商品关联Id)；`thirdPayFee`(三方支付金额)；`thirdUsername`(三方客户姓名)；`thirdUserMobile`(三方手机号码)；`flowType`(流量类型)；`thirdOrderStatus`(三方订单状态)；`thirdCampusName`(三方门店信息)；`thirdOrderCreateTime`(三方订单创建时间)；`mobileTime`(手机号获取时间)；`followTime`(跟进时间)；`thirdOrderTags`(订单备注)；`followRemark`(跟进备注)；`thirdRefundTime`(退款时间)；`thirdRefundRemark`(退款备注)；`thirdVerifyTime`(核销时间)；`thirdVerifyPlatform`(核销类型)；`thirdVerifyRemark`(核销备注)；`reserveAdminName`(操作员工)；`reserveCreateTime`(操作时间)；`orderSn`(系统订单编号)；`totalReserveAmount`(总预约次数)；`remainReserveAmount`(剩余次数)；`username`(系统用户姓名)；`profile`(头像)；`followAdminName`(跟进人姓名)；`goodsName`(系统商品名称)；`createTime`(创建时间)；`followFlag`(是否跟进)；`thirdRefundFlag`(是否退款)；`thirdVerifyFlag`(是否核销)
- 线上接口字段：`adminName`、`allDiscount`、`bindQywxFlag`、`cancelFlag`、`changeRemark`、`checkAdminId`、`checkAdminName`、`checkRemark`、`checkStatus`、`checkTime`、`couponDesc`、`couponFee`、`createTime`、`delayFlag`、`departmentName`、`departmentOrder`、`endTime`、`flowType`、`followAdminName`、`followFlag`、`followRemark`、`followTime`、`goodsName`、`handlingFee`、`id`、`kolFee`、`leaderName`、`merchantNetProceeds`、`mobile`、`nickname`、`operationStatus`、`orderId`、`orderSn`、`parentDepartmentId`、`payDiscount`、`payTime`、`personalDeduct`、`personalFlag`、`platform`、`platformDiscount`、`platformSubsidy`、`profile`、`rechargeDesc`、`remainFee`、`remainReserveAmount`、`reserveAdminName`、`reserveCampusName`、`reserveCreateTime`、`reserveFee`、`reserveFrom`、`reserveGoodsName`、`reserveTeacherName`、`reserveTeacherProfile`、`reviewImageUrl`、`scheduleDate`、`startTime`、`thirdCampusName`、`thirdGoodsId`、`thirdGoodsName`、`thirdOrderCreateTime`、`thirdOrderId`、`thirdOrderSn`、`thirdOrderStatus`、`thirdOrderTags`、`thirdOriPayFee`、`thirdPayFee`、`thirdRefundFlag`、`thirdRefundRemark`、`thirdRefundTime`、`thirdUserMobile`、`thirdUsername`、`thirdVerifyAdminName`、`thirdVerifyFlag`、`thirdVerifyPlatform`、`thirdVerifyRemark`、`thirdVerifyTime`、`totalPayFee`、`totalReserveAmount`、`userCouponDesc`、`userId`、`userRealPay`、`username`
- 使用接口：`GET /order/admin/listUserOrderReserve`；`POST /order/admin/cancelReverse`；`GET /order/admin/searchThirdOrder`；`POST /order/admin/exportThirdOrder`；`GET /department/listDepartment`
- 后端相关类型：`AppDepartmentResponse`、`BaseResponse`

### 核销订单 — `/order/thirdVerifyOrder`

- 前端组件：`./OrderModule/ThirdOrder`
- 前端列：`id`(操作)；`thirdOrderSn`(三方订单编号)；`thirdGoodsName`(三方商品名称)；`thirdGoodsId`(三方商品关联Id)；`thirdPayFee`(三方支付金额)；`thirdUsername`(三方客户姓名)；`thirdUserMobile`(三方手机号码)；`flowType`(流量类型)；`thirdOrderStatus`(三方订单状态)；`thirdCampusName`(三方门店信息)；`thirdOrderCreateTime`(三方订单创建时间)；`mobileTime`(手机号获取时间)；`followTime`(跟进时间)；`thirdOrderTags`(订单备注)；`followRemark`(跟进备注)；`thirdRefundTime`(退款时间)；`thirdRefundRemark`(退款备注)；`thirdVerifyTime`(核销时间)；`thirdVerifyPlatform`(核销类型)；`thirdVerifyRemark`(核销备注)；`reserveAdminName`(操作员工)；`reserveCreateTime`(操作时间)；`orderSn`(系统订单编号)；`totalReserveAmount`(总预约次数)；`remainReserveAmount`(剩余次数)；`username`(系统用户姓名)；`profile`(头像)；`followAdminName`(跟进人姓名)；`goodsName`(系统商品名称)；`createTime`(创建时间)；`followFlag`(是否跟进)；`thirdRefundFlag`(是否退款)；`thirdVerifyFlag`(是否核销)
- 线上接口字段：`adminName`、`allDiscount`、`bindQywxFlag`、`cancelFlag`、`changeRemark`、`checkAdminId`、`checkAdminName`、`checkRemark`、`checkStatus`、`checkTime`、`couponDesc`、`couponFee`、`createTime`、`delayFlag`、`departmentName`、`departmentOrder`、`endTime`、`flowType`、`followAdminName`、`followFlag`、`followRemark`、`followTime`、`goodsName`、`handlingFee`、`id`、`kolFee`、`leaderName`、`merchantNetProceeds`、`mobile`、`nickname`、`operationStatus`、`orderId`、`orderSn`、`parentDepartmentId`、`payDiscount`、`payTime`、`personalDeduct`、`personalFlag`、`platform`、`platformDiscount`、`platformSubsidy`、`profile`、`rechargeDesc`、`remainFee`、`remainReserveAmount`、`reserveAdminName`、`reserveCampusName`、`reserveCreateTime`、`reserveFee`、`reserveFrom`、`reserveGoodsName`、`reserveTeacherName`、`reserveTeacherProfile`、`reviewImageUrl`、`scheduleDate`、`startTime`、`thirdCampusName`、`thirdGoodsId`、`thirdGoodsName`、`thirdOrderCreateTime`、`thirdOrderId`、`thirdOrderSn`、`thirdOrderStatus`、`thirdOrderTags`、`thirdOriPayFee`、`thirdPayFee`、`thirdRefundFlag`、`thirdRefundRemark`、`thirdRefundTime`、`thirdUserMobile`、`thirdUsername`、`thirdVerifyAdminName`、`thirdVerifyFlag`、`thirdVerifyPlatform`、`thirdVerifyRemark`、`thirdVerifyTime`、`totalPayFee`、`totalReserveAmount`、`userCouponDesc`、`userId`、`userRealPay`、`username`
- 使用接口：`GET /order/admin/listUserOrderReserve`；`POST /order/admin/cancelReverse`；`GET /order/admin/searchThirdOrder`；`POST /order/admin/exportThirdOrder`；`GET /department/listDepartment`
- 后端相关类型：`AppDepartmentResponse`、`BaseResponse`

### 退款订单 — `/order/thirdRefundOrder`

- 前端组件：`./OrderModule/ThirdOrder`
- 前端列：`id`(操作)；`thirdOrderSn`(三方订单编号)；`thirdGoodsName`(三方商品名称)；`thirdGoodsId`(三方商品关联Id)；`thirdPayFee`(三方支付金额)；`thirdUsername`(三方客户姓名)；`thirdUserMobile`(三方手机号码)；`flowType`(流量类型)；`thirdOrderStatus`(三方订单状态)；`thirdCampusName`(三方门店信息)；`thirdOrderCreateTime`(三方订单创建时间)；`mobileTime`(手机号获取时间)；`followTime`(跟进时间)；`thirdOrderTags`(订单备注)；`followRemark`(跟进备注)；`thirdRefundTime`(退款时间)；`thirdRefundRemark`(退款备注)；`thirdVerifyTime`(核销时间)；`thirdVerifyPlatform`(核销类型)；`thirdVerifyRemark`(核销备注)；`reserveAdminName`(操作员工)；`reserveCreateTime`(操作时间)；`orderSn`(系统订单编号)；`totalReserveAmount`(总预约次数)；`remainReserveAmount`(剩余次数)；`username`(系统用户姓名)；`profile`(头像)；`followAdminName`(跟进人姓名)；`goodsName`(系统商品名称)；`createTime`(创建时间)；`followFlag`(是否跟进)；`thirdRefundFlag`(是否退款)；`thirdVerifyFlag`(是否核销)
- 线上接口字段：`adminName`、`allDiscount`、`bindQywxFlag`、`cancelFlag`、`changeRemark`、`checkAdminId`、`checkAdminName`、`checkRemark`、`checkStatus`、`checkTime`、`couponDesc`、`couponFee`、`createTime`、`delayFlag`、`departmentName`、`departmentOrder`、`endTime`、`flowType`、`followAdminName`、`followFlag`、`followRemark`、`followTime`、`goodsName`、`handlingFee`、`id`、`kolFee`、`leaderName`、`merchantNetProceeds`、`mobile`、`nickname`、`operationStatus`、`orderId`、`orderSn`、`parentDepartmentId`、`payDiscount`、`payTime`、`personalDeduct`、`personalFlag`、`platform`、`platformDiscount`、`platformSubsidy`、`profile`、`rechargeDesc`、`remainFee`、`remainReserveAmount`、`reserveAdminName`、`reserveCampusName`、`reserveCreateTime`、`reserveFee`、`reserveFrom`、`reserveGoodsName`、`reserveTeacherName`、`reserveTeacherProfile`、`reviewImageUrl`、`scheduleDate`、`startTime`、`thirdCampusName`、`thirdGoodsId`、`thirdGoodsName`、`thirdOrderCreateTime`、`thirdOrderId`、`thirdOrderSn`、`thirdOrderStatus`、`thirdOrderTags`、`thirdOriPayFee`、`thirdPayFee`、`thirdRefundFlag`、`thirdRefundRemark`、`thirdRefundTime`、`thirdUserMobile`、`thirdUsername`、`thirdVerifyAdminName`、`thirdVerifyFlag`、`thirdVerifyPlatform`、`thirdVerifyRemark`、`thirdVerifyTime`、`totalPayFee`、`totalReserveAmount`、`userCouponDesc`、`userId`、`userRealPay`、`username`
- 使用接口：`GET /order/admin/listUserOrderReserve`；`POST /order/admin/cancelReverse`；`GET /order/admin/searchThirdOrder`；`POST /order/admin/exportThirdOrder`；`GET /department/listDepartment`
- 后端相关类型：`AppDepartmentResponse`、`BaseResponse`

### 退充值金和券 — `/order/refundVouchersSet`

- 前端组件：`./OrderModule/RefundVouchersSet`
- 前端列：`couponName`(优惠券名称)；`couponCode`(优惠券码)；`couponMoney`(优惠券金额)；`rechargeMoney`(金额)；`useDesc`(使用说明)；`createTime`(使用时间)
- 线上接口字段：`addType`、`adminName`、`auditStage`、`bizType`、`campusId`、`campusName`、`checkAdminName`、`checkRemark`、`checkTime`、`couponCode`、`couponMoney`、`couponName`、`createTime`、`enterAdminName`、`enterRecordId`、`enterStatus`、`expireDate`、`financeCheckAdminId`、`financeCheckAdminName`、`financeCheckRemark`、`financeCheckTime`、`fromDesc`、`fromUserOrderSn`、`id`、`mobile`、`payType`、`profile`、`realRechargeMoney`、`rechargeMoney`、`refundAccount`、`refundBank`、`refundFlag`、`refundId`、`refundUsername`、`remark`、`status`、`storeCheckAdminId`、`storeCheckAdminName`、`storeCheckRemark`、`storeCheckTime`、`totalUserAddBalance`、`totalUserUseBalance`、`useDesc`、`useMobile`、`useOrderDesc`、`useOrderSn`、`useProfile`、`useTime`、`useUsername`、`userId`、`userRemainBalance`、`username`
- 使用接口：`GET /user/admin/checkUserInfo`；`POST /user/admin/refundBalanceAndCoupon`；`GET /user/admin/listUserCoupon`；`GET /user/admin/listUserRechargeRecord`
- 后端相关类型：`AppListUserCouponResponse`、`AppListUserRechargeRecordResponse`、`AppUserDetailResponse`、`AppUserRefundBalanceAndCouponRequest`、`BaseEmptyResponse`、`BaseResponse`、`HttpServletRequest`

### 充值金和券退款记录 — `/order/checkRefundBalanceAndCouponCampusList`

- 前端组件：`./OrderModule/CheckRefundBalanceAndCouponList`
- 前端列：`username`(用户姓名)；`mobile`(手机)；`campusName`(门店)；`refundBalance`(实际退款金额)；`realRefundBalance`(退款充值金)；`refundUserCouponDesc`(券描述)；`couponName`(优惠券名称)；`couponCode`(优惠券码)；`couponMoney`(优惠券金额)；`createTime`(创建时间)；`payType`(退款方式)；`refundAccount`(退款账号)；`refundUsername`(退款用户名)；`refundBank`(退款银行)；`remark`(备注)；`status`(状态)；`enterAdminName`(经办人)；`id`(审核)
- 线上接口字段：`auditStage`、`campusId`、`campusName`、`checkAdminName`、`checkRemark`、`createTime`、`enterAdminName`、`financeCheckAdminId`、`financeCheckAdminName`、`financeCheckRemark`、`financeCheckTime`、`id`、`mobile`、`payType`、`realRefundBalance`、`refundAccount`、`refundBalance`、`refundBank`、`refundUserCouponDesc`、`refundUsername`、`remark`、`status`、`storeCheckAdminId`、`storeCheckAdminName`、`storeCheckRemark`、`storeCheckTime`、`username`
- 使用接口：`GET /teach/campus/getCampusDetail`；`GET /user/admin/listUserRefundBalanceAndCouponRecord`
- 后端相关类型：`AppCampusDetailResponse`、`AppUserRefundBalanceAndCouponRecordResponse`、`BaseResponse`

### 门店操作订单退款 — `/order/orderRefundCampus`

- 前端组件：`./OrderModule/OrderList` · pageFieldType：`orderList`
- 前端列：`username`(姓名)；`mobile`(手机)；`createTime`(订单时间)；`orderDesc`(订单信息)；`orderSn`(订单编号)；`thirdOrderSn`(第三方订单号)；`flowType`(流量类型)；`mobileTime`(手机号获取时间)；`goodsStatus`(商品状态)；`thirdVerifyTime`(三方核销时间)；`campusName`(门店)；`orderSource`(订单来源)；`notReserveGoodsFlag`(是否化妆品订单)；`couponMoney`(优惠券金额)；`balanceFee`(余额支付金额)；`useOrderBalance`(使用订单余额)；`couponDesc`(赠送优惠券信息)；`couponName`(优惠券名称)；`couponCode`(优惠券码)；`couponTime`(创建时间)；`rechargeDesc`(赠送充值金信息)；`rechargeMoney`(充值金名称)；`receiptNo`(交易单号)；`pictures`(充值截图)；`rechargeTime`(创建时间)；`userCouponDesc`(优惠券支付信息)；`orderType`(订单类型)；`addAdminName`(创建人)；`thirdOrderTags`(订单备注)；`content`(订单描述)；`thirdFollowRemark`(履约订单备注)；`followTime`(认领时间)；`payFee`(应收)；`totalFee`(商品售价)；`realPayFee`(实收)；`userRealPay`(用户实付)；`platformSubsidy`(支付优惠)；`payDiscount`(平台补贴)；`kolFee`(达人佣金)；`handlingFee`(手续费)；`merchantNetProceeds`(商家收入)；`status`(状态)；`payTime`(支付时间)；`verifyTime`(核销时间)；`checkAdminName`(复核人)；`auditStage`(审核阶段)；`checkTime`(复核时间)；`reserveFlag`(预约次数)；`id`(详情)
- 线上接口字段：`addAdminName`、`addOrderBalance`、`allDiscount`、`auditStage`、`balanceFee`、`campusId`、`campusName`、`cancelAdminId`、`cancelAdminName`、`cancelFlag`、`cancelRemark`、`cancelTime`、`cancelType`、`certificateImages`、`checkAdminName`、`checkRemark`、`checkTime`、`claimAdminId`、`claimAdminName`、`claimTime`、`content`、`contractFlag`、`couponCode`、`couponDesc`、`couponFee`、`createTime`、`delayFlag`、`departmentName`、`departmentOrder`、`discount`、`enterAdminId`、`expressPrice`、`financeCheckAdminId`、`financeCheckAdminName`、`financeCheckRemark`、`financeCheckTime`、`flowType`、`followTime`、`goodsAmount`、`goodsId`、`goodsStatus`、`handlingFee`、`id`、`invalidFlag`、`kolFee`、`leaderName`、`merchantNetProceeds`、`mobile`、`mobileTime`、`notReserveGoodsFlag`、`operationStatus`、`orderDate`、`orderDesc`、`orderSn`、`orderSource`、`orderType`、`otherThirdOrderSn`、`parentDepartmentId`、`payDiscount`、`payFee`、`payTime`、`payType`、`platformDiscount`、`platformSubsidy`、`profile`、`realPayFee`、`receiptNo`、`receivableFee`、`rechargeDesc`、`remainFlag`、`remainMoney`、`remainReserveAmount`、`remark`、`reserveAdminName`、`reserveCampusName`、`reserveDate`、`reserveEndTime`、`reserveFlag`、`reserveFrom`、`reserveStartTime`、`reserveTeacherName`、`reserveTeacherProfile`、`status`、`storeCheckAdminId`、`storeCheckAdminName`、`storeCheckRemark`、`storeCheckTime`、`teacherId`、`thirdFollowRemark`、`thirdOrderId`、`thirdOrderSn`、`thirdOrderTags`、`thirdVerifyTime`、`totalFee`、`totalReserveAmount`、`useOrderBalance`、`userCouponDesc`、`userId`、`userRealPay`、`username`、`verifyTime`
- 使用接口：`GET /order/admin/searchOrder`；`POST /order/admin/exportUserOrder`；`GET /teach/campus/getCampusDetail`；`POST /order/admin/invalidCheckOrder`；`GET /department/listDepartment`
- 后端相关类型：`AppCampusDetailResponse`、`AppDepartmentResponse`、`BaseResponse`

### 化妆品退款记录 — `/order/userOrderCampusRefund`

- 前端组件：`./OrderModule/UserOrderRefund`
- 前端列：`username`(用户)；`goodsInfo`(退款商品)；`goodsName`(商品名称)；`goodsCover`(封面图)；`refundMoney`(退款金额)；`refundType`(退款类型)；`campusName`(门店)；`adminName`(操作人)；`createTime`(退款时间)；`payType`(退款方式)；`refundAccount`(退款账号)；`refundUsername`(退款用户名)；`refundBank`(退款银行)；`remark`(备注)；`status`(状态)；`id`(打印退款申请单)
- 线上接口字段：`address`、`adminName`、`auditStage`、`campusId`、`campusName`、`checkAdminName`、`checkRemark`、`checkTime`、`cityCode`、`cityName`、`createTime`、`districtCode`、`districtName`、`financeCheckAdminId`、`financeCheckAdminName`、`financeCheckRemark`、`financeCheckTime`、`fullAddress`、`goodsInfo`、`id`、`lat`、`lnt`、`mobile`、`orderSn`、`payType`、`payment`、`phone`、`provinceCode`、`provinceName`、`refundAccount`、`refundBank`、`refundMoney`、`refundType`、`refundUsername`、`remark`、`sortOrder`、`status`、`storeCheckAdminId`、`storeCheckAdminName`、`storeCheckRemark`、`storeCheckTime`、`username`
- 使用接口：`GET /teach/campus/listCampus`；`GET /order/admin/searchUserOrderRefund`；`POST /order/admin/exportUserOrderRefund`；`GET /teach/campus/getCampusDetail`
- 后端相关类型：`AppCampusDetailResponse`、`AppCampusResponse`、`BaseResponse`

### 充值金退款记录 — `/order/userRechargeCampusRecord`

- 前端组件：`./OrderModule/UserRechargeRecord`
- 前端列：`username`(姓名)；`profile`(头像)；`mobile`(手机号)；`campusName`(门店)；`rechargeMoney`(实际退款金额)；`realRechargeMoney`(退款充值金)；`totalUserAddBalance`(累计充值金额)；`totalUserUseBalance`(累计使用金额)；`userRemainBalance`(剩余余额)；`payType`(退款方式)；`refundUsername`(退款人姓名)；`refundAccount`(退款人账户)；`refundBank`(开户行)；`remark`(备注)；`status`(状态)；`createTime`(创建时间)；`enterAdminName`(经办人)；`id`(打印退款申请单)
- 线上接口字段：`addType`、`address`、`adminName`、`auditStage`、`bizType`、`campusId`、`campusName`、`checkAdminName`、`checkRemark`、`checkTime`、`cityCode`、`cityName`、`createTime`、`districtCode`、`districtName`、`enterAdminName`、`financeCheckAdminId`、`financeCheckAdminName`、`financeCheckRemark`、`financeCheckTime`、`fromUserOrderSn`、`fullAddress`、`id`、`lat`、`lnt`、`mobile`、`payType`、`payment`、`phone`、`profile`、`provinceCode`、`provinceName`、`realRechargeMoney`、`rechargeMoney`、`refundAccount`、`refundBank`、`refundFlag`、`refundId`、`refundUsername`、`remark`、`sortOrder`、`status`、`storeCheckAdminId`、`storeCheckAdminName`、`storeCheckRemark`、`storeCheckTime`、`totalUserAddBalance`、`totalUserUseBalance`、`useDesc`、`useOrderDesc`、`useOrderSn`、`userId`、`userRemainBalance`、`username`
- 使用接口：`GET /teach/campus/listCampus`；`POST /order/admin/exportRechargeRecord`；`GET /teach/campus/getCampusDetail`；`POST /user/admin/exportUserRechargeRecord`；`GET /user/admin/getUserRefundBalanceAndCouponRecordDetail`；`GET /user/admin/listUserRechargeRecord`
- 后端相关类型：`AppCampusDetailResponse`、`AppCampusResponse`、`AppListUserRechargeRecordResponse`、`AppUserRefundBalanceAndCouponRecordDetailResponse`、`BaseResponse`

### 门店订单审核 — `/order/checkOrderCampusList`

- 前端组件：`./OrderModule/CheckOrderList`
- 前端列：`username`(姓名)；`mobile`(手机)；`campusName`(门店)；`createTime`(订单时间)；`orderDesc`(订单信息)；`orderSn`(订单编号)；`orderType`(订单类型)；`addAdminName`(创建人)；`totalFee`(商品售价)；`payFee`(应收)；`realPayFee`(实收)；`status`(状态)；`goodsAmount`(商品数量)；`payTime`(支付时间)
- 线上接口字段：`addAdminName`、`addOrderBalance`、`address`、`allDiscount`、`auditStage`、`balanceFee`、`campusId`、`campusName`、`cancelAdminId`、`cancelAdminName`、`cancelFlag`、`cancelRemark`、`cancelTime`、`cancelType`、`certificateImages`、`checkAdminName`、`checkRemark`、`checkTime`、`cityCode`、`cityName`、`claimAdminId`、`claimAdminName`、`claimTime`、`content`、`contractFlag`、`couponCode`、`couponDesc`、`couponFee`、`createTime`、`delayFlag`、`departmentName`、`discount`、`districtCode`、`districtName`、`enterAdminId`、`expressPrice`、`financeCheckAdminId`、`financeCheckAdminName`、`financeCheckRemark`、`financeCheckTime`、`flowType`、`followTime`、`fullAddress`、`goodsAmount`、`goodsId`、`goodsStatus`、`handlingFee`、`id`、`invalidFlag`、`kolFee`、`lat`、`lnt`、`merchantNetProceeds`、`mobile`、`mobileTime`、`notReserveGoodsFlag`、`operationStatus`、`orderDate`、`orderDesc`、`orderSn`、`orderSource`、`orderType`、`otherThirdOrderSn`、`payDiscount`、`payFee`、`payTime`、`payType`、`payment`、`phone`、`platformDiscount`、`platformSubsidy`、`profile`、`provinceCode`、`provinceName`、`realPayFee`、`receiptNo`、`receivableFee`、`rechargeDesc`、`remainFlag`、`remainMoney`、`remainReserveAmount`、`remark`、`reserveAdminName`、`reserveCampusName`、`reserveDate`、`reserveEndTime`、`reserveFlag`、`reserveFrom`、`reserveStartTime`、`reserveTeacherName`、`reserveTeacherProfile`、`sortOrder`、`status`、`storeCheckAdminId`、`storeCheckAdminName`、`storeCheckRemark`、`storeCheckTime`、`teacherId`、`thirdFollowRemark`、`thirdOrderId`、`thirdOrderSn`、`thirdOrderTags`、`thirdVerifyTime`、`totalFee`、`totalReserveAmount`、`useOrderBalance`、`userCouponDesc`、`userId`、`userRealPay`、`username`、`verifyTime`
- 使用接口：`GET /teach/campus/listCampus`；`GET /order/admin/searchToCheckOrder`；`GET /order/admin/getOrderDetail`
- 后端相关类型：`AppCampusResponse`、`BaseResponse`

### 门店预约审核 — `/order/checkCampusReserveList`

- 前端组件：`./OrderModule/CheckCampusReserveList`
- 前端列：`orderSn`(订单编号)；`username`(姓名)；`mobile`(手机)；`reserveGoodsName`(预约商品)；`reserveCampusName`(预约门店)；`reserveTeacherName`(预约老师)；`scheduleDate`(预约时间)；`checkStatus`(店长审核)；`checkAdminName`(审核人)；`checkTime`(审核时间)；`checkRemark`(审核备注)；`reserveAdminName`(操作员工)
- 线上接口字段：`adminName`、`bindQywxFlag`、`cancelFlag`、`changeRemark`、`checkAdminId`、`checkAdminName`、`checkRemark`、`checkStatus`、`checkTime`、`couponDesc`、`couponFee`、`createTime`、`delayFlag`、`endTime`、`followRemark`、`id`、`mobile`、`nickname`、`orderId`、`orderSn`、`personalDeduct`、`personalFlag`、`profile`、`rechargeDesc`、`remainFee`、`remainReserveAmount`、`reserveAdminName`、`reserveCampusName`、`reserveFee`、`reserveFrom`、`reserveGoodsName`、`reserveTeacherName`、`reserveTeacherProfile`、`reviewImageUrl`、`scheduleDate`、`startTime`、`thirdOrderId`、`thirdOrderSn`、`thirdOrderStatus`、`thirdOrderTags`、`thirdVerifyTime`、`totalPayFee`、`totalReserveAmount`、`userCouponDesc`、`userId`、`username`
- 使用接口：`GET /order/admin/listUserOrderReserve`

### 审核订单退款 — `/order/checkUserOrderRefund`

- 前端组件：`./OrderModule/CheckUserOrderRefund`
- 前端列：`username`(用户)；`campusName`(门店)；`goodsInfo`(退款商品)；`goodsName`(商品名称)；`goodsCover`(封面图)；`refundMoney`(退款金额)；`refundType`(退款类型)；`payType`(退款方式)；`refundAccount`(退款账号)；`refundUsername`(退款用户名)；`refundBank`(退款银行)；`remark`(备注)；`adminName`(操作人)；`createTime`(退款时间)；`status`(状态)；`id`(审核)
- 线上接口字段：`adminName`、`auditStage`、`campusId`、`campusName`、`checkAdminName`、`checkRemark`、`checkTime`、`createTime`、`financeCheckAdminId`、`financeCheckAdminName`、`financeCheckRemark`、`financeCheckTime`、`goodsInfo`、`id`、`mobile`、`orderSn`、`payType`、`refundAccount`、`refundBank`、`refundMoney`、`refundType`、`refundUsername`、`remark`、`status`、`storeCheckAdminId`、`storeCheckAdminName`、`storeCheckRemark`、`storeCheckTime`、`username`
- 使用接口：`GET /order/admin/searchUserOrderRefund`；`GET /teach/campus/getCampusDetail`
- 后端相关类型：`AppCampusDetailResponse`、`BaseResponse`

### 审核充值金和券退款 — `/order/checkRefundBalanceAndCouponList`

- 前端组件：`./OrderModule/CheckRefundBalanceAndCouponList`
- 前端列：`username`(用户姓名)；`mobile`(手机)；`campusName`(门店)；`refundBalance`(实际退款金额)；`realRefundBalance`(退款充值金)；`refundUserCouponDesc`(券描述)；`couponName`(优惠券名称)；`couponCode`(优惠券码)；`couponMoney`(优惠券金额)；`createTime`(创建时间)；`payType`(退款方式)；`refundAccount`(退款账号)；`refundUsername`(退款用户名)；`refundBank`(退款银行)；`remark`(备注)；`status`(状态)；`enterAdminName`(经办人)；`id`(审核)
- 线上接口字段：`auditStage`、`campusId`、`campusName`、`checkAdminName`、`checkRemark`、`createTime`、`enterAdminName`、`financeCheckAdminId`、`financeCheckAdminName`、`financeCheckRemark`、`financeCheckTime`、`id`、`mobile`、`payType`、`realRefundBalance`、`refundAccount`、`refundBalance`、`refundBank`、`refundUserCouponDesc`、`refundUsername`、`remark`、`status`、`storeCheckAdminId`、`storeCheckAdminName`、`storeCheckRemark`、`storeCheckTime`、`username`
- 使用接口：`GET /teach/campus/getCampusDetail`；`GET /user/admin/listUserRefundBalanceAndCouponRecord`
- 后端相关类型：`AppCampusDetailResponse`、`AppUserRefundBalanceAndCouponRecordResponse`、`BaseResponse`

### 门店优惠券审核 — `/order/couponCampusRecord`

- 前端组件：`./OrderModule/CouponRecord`
- 前端列：`username`(用户姓名)；`mobile`(手机号)；`campusName`(门店名称)；`couponInfo`(优惠券列表)；`couponName`(优惠券名称)；`couponCode`(优惠券码)；`couponMoney`(优惠券金额)；`couponTime`(创建时间)；`status`(状态)；`createAdminName`(发放人)；`checkAdminName`(审核人)；`checkTime`(审核时间)；`checkRemark`(审核备注)；`createTime`(创建时间)；`fromDesc`(来源信息)；`id`(审核)
- 线上接口字段：`address`、`campusId`、`campusName`、`checkAdminName`、`checkRemark`、`checkTime`、`cityCode`、`cityName`、`couponInfo`、`createAdminId`、`createAdminName`、`createTime`、`districtCode`、`districtName`、`expireDate`、`fromDesc`、`fromOrderSn`、`fullAddress`、`id`、`lat`、`lnt`、`mobile`、`payment`、`phone`、`pictures`、`provinceCode`、`provinceName`、`remark`、`sortOrder`、`status`、`username`
- 使用接口：`GET /teach/campus/listCampus`；`GET /order/admin/listCouponRecord`；`POST /order/admin/exportCouponRecord`
- 后端相关类型：`AppCampusResponse`、`BaseResponse`

### 门店充值金审核 — `/order/rechargeCampusRecord`

- 前端组件：`./OrderModule/RechargeRecord`
- 前端列：`username`(用户姓名)；`mobile`(手机号)；`rechargeMoney`(充值金额)；`payStage`(款项类型)；`payType`(支付方式)；`serialNo`(流水号)；`receiptNo`(交易单号)；`campusName`(门店名称)；`pictures`(充值截图)；`status`(状态)；`createAdminName`(发放人)；`payTime`(付款时间)；`createTime`(创建时间)；`fromDesc`(来源信息)；`id`(审核)
- 线上接口字段：`auditStage`、`campusId`、`campusName`、`checkAdminName`、`checkRemark`、`checkTime`、`createAdminId`、`createAdminName`、`createTime`、`financeCheckAdminId`、`financeCheckAdminName`、`financeCheckRemark`、`financeCheckTime`、`fromDesc`、`fromOrderSn`、`id`、`mobile`、`payStage`、`payTime`、`payType`、`pictures`、`receiptNo`、`rechargeMoney`、`serialNo`、`status`、`storeCheckAdminId`、`storeCheckAdminName`、`storeCheckRemark`、`storeCheckTime`、`username`
- 使用接口：`GET /order/admin/listRechargeRecord`；`POST /order/admin/exportRechargeRecord`；`GET /teach/campus/getCampusDetail`；`POST /order/admin/invalidUserRecharge`；`POST /order/admin/updateRechargeReceiptNo`
- 后端相关类型：`AppCampusDetailResponse`、`AppUpdateRechargeReceiptNoRequest`、`BaseEmptyResponse`、`BaseResponse`、`HttpServletRequest`

### 门店审核 — `/order/orderCampusCheckList`

- 前端组件：`./OrderModule/OrderCheckList` · pageFieldType：`orderCheckList`
- 前端列：`username`(姓名)；`mobile`(手机)；`createTime`(订单时间)；`orderDesc`(订单信息)；`orderSn`(订单编号)；`campusName`(门店)；`orderSource`(订单来源)；`notReserveGoodsFlag`(是否化妆品订单)；`couponMoney`(优惠券金额)；`balanceFee`(余额支付金额)；`couponDesc`(赠送优惠券信息)；`couponName`(优惠券名称)；`couponCode`(优惠券码)；`couponTime`(创建时间)；`rechargeDesc`(赠送充值金信息)；`rechargeMoney`(充值金名称)；`receiptNo`(交易单号)；`pictures`(充值截图)；`rechargeTime`(创建时间)；`userCouponDesc`(优惠券支付信息)；`orderType`(订单类型)；`addAdminName`(创建人)；`thirdOrderTags`(订单备注)；`thirdFollowRemark`(履约订单备注)；`totalFee`(商品售价)；`payFee`(应收)；`realPayFee`(实收)；`status`(状态)；`payTime`(支付时间)；`reserveFlag`(预约次数)；`id`(详情)
- 线上接口字段：`addAdminName`、`addOrderBalance`、`allDiscount`、`auditStage`、`balanceFee`、`campusId`、`campusName`、`cancelAdminId`、`cancelAdminName`、`cancelFlag`、`cancelRemark`、`cancelTime`、`cancelType`、`certificateImages`、`checkAdminName`、`checkRemark`、`checkTime`、`claimAdminId`、`claimAdminName`、`claimTime`、`content`、`contractFlag`、`couponCode`、`couponDesc`、`couponFee`、`createTime`、`delayFlag`、`departmentName`、`discount`、`enterAdminId`、`expressPrice`、`financeCheckAdminId`、`financeCheckAdminName`、`financeCheckRemark`、`financeCheckTime`、`flowType`、`followTime`、`goodsAmount`、`goodsId`、`goodsStatus`、`handlingFee`、`id`、`invalidFlag`、`kolFee`、`merchantNetProceeds`、`mobile`、`mobileTime`、`notReserveGoodsFlag`、`operationStatus`、`orderDate`、`orderDesc`、`orderSn`、`orderSource`、`orderType`、`otherThirdOrderSn`、`payDiscount`、`payFee`、`payTime`、`payType`、`platformDiscount`、`platformSubsidy`、`profile`、`realPayFee`、`receiptNo`、`receivableFee`、`rechargeDesc`、`remainFlag`、`remainMoney`、`remainReserveAmount`、`remark`、`reserveAdminName`、`reserveCampusName`、`reserveDate`、`reserveEndTime`、`reserveFlag`、`reserveFrom`、`reserveStartTime`、`reserveTeacherName`、`reserveTeacherProfile`、`status`、`storeCheckAdminId`、`storeCheckAdminName`、`storeCheckRemark`、`storeCheckTime`、`teacherId`、`thirdFollowRemark`、`thirdOrderId`、`thirdOrderSn`、`thirdOrderTags`、`thirdVerifyTime`、`totalFee`、`totalReserveAmount`、`useOrderBalance`、`userCouponDesc`、`userId`、`userRealPay`、`username`、`verifyTime`
- 使用接口：`GET /order/admin/searchOrder`；`POST /order/admin/exportUserOrder`

## 客户

### 客户列表 — `/userModule/overviewSettingList`

- 前端组件：`./UserModule/User`
- 前端列：`username`(客户昵称)；`profile`(头像)；`campusNames`(门店)；`adminName`(员工姓名)；`wechatId`(微信号)；`gender`(性别)；`mobile`(手机号)；`bindQywxFlag`(是否添加企微)；`balance`(余额)；`createTime`(创建时间)；`status`(状态)；`id`(详情)
- 线上接口字段：`address`、`adminId`、`adminName`、`balance`、`bindQywxFlag`、`campusIds`、`campusName`、`campusNames`、`cityCode`、`cityName`、`createTime`、`districtCode`、`districtName`、`fullAddress`、`gender`、`id`、`idCard`、`lat`、`lnt`、`mobile`、`payment`、`personalAmount`、`phone`、`profile`、`provinceCode`、`provinceName`、`remark`、`sortOrder`、`status`、`userDesc`、`username`
- 使用接口：`GET /teach/campus/listCampus`；`GET /user/admin/searchUser`；`POST /user/admin/exportCampusUser`；`POST /user/admin/enableUser`；`POST /user/admin/disableUser`
- 后端相关类型：`AppCampusResponse`、`AppChangeUserStatusRequest`、`AppListUserResponse`、`BaseEmptyResponse`、`BaseResponse`

### 门店用户 — `/userModule/overviewCampusSettingList`

- 前端组件：`./UserModule/User`
- 前端列：`username`(客户昵称)；`profile`(头像)；`campusNames`(门店)；`adminName`(员工姓名)；`wechatId`(微信号)；`gender`(性别)；`mobile`(手机号)；`bindQywxFlag`(是否添加企微)；`balance`(余额)；`createTime`(创建时间)；`status`(状态)；`id`(详情)
- 线上接口字段：`address`、`adminId`、`adminName`、`balance`、`bindQywxFlag`、`campusIds`、`campusName`、`campusNames`、`cityCode`、`cityName`、`createTime`、`districtCode`、`districtName`、`fullAddress`、`gender`、`id`、`idCard`、`lat`、`lnt`、`mobile`、`payment`、`personalAmount`、`phone`、`profile`、`provinceCode`、`provinceName`、`remark`、`sortOrder`、`status`、`userDesc`、`username`
- 使用接口：`GET /teach/campus/listCampus`；`GET /user/admin/searchUser`；`POST /user/admin/exportCampusUser`；`POST /user/admin/enableUser`；`POST /user/admin/disableUser`
- 后端相关类型：`AppCampusResponse`、`AppChangeUserStatusRequest`、`AppListUserResponse`、`BaseEmptyResponse`、`BaseResponse`

## 营销

### 分校排课表 — `/answeringModule/fulfillmentScheduleDate`

- 前端组件：`./AnsweringModule/FulfillmentScheduleDate`
- 前端列：该页 `index.jsx` 未检出 `title/dataIndex` 静态列（可能为表单/详情页）。
- 线上接口字段：`address`、`campusName`、`cityCode`、`cityName`、`districtCode`、`districtName`、`fullAddress`、`id`、`lat`、`lnt`、`payment`、`phone`、`provinceCode`、`provinceName`、`remark`、`sortOrder`、`status`、`username`
- 使用接口：`GET /auth/admin/listAdminSimpleInfo`；`GET /teach/campus/listMyCampus`；`GET /teach/scheduleConfig/listCampusScheduleDate`；`GET /teach/scheduleConfig/listCampusScheduleDateStat`
- 后端相关类型：`AppCampusResponse`、`AppCampusScheduleDateResponse`、`AppCampusScheduleDateStatResponse`、`AppListAuthAdminSimpleInfoResponse`、`BaseResponse`、`HttpServletRequest`

### 门店老师 — `/answeringModule/answeringCampusAccount`

- 前端组件：`./AnsweringModule/AnsweringAccount`
- 前端列：`profile`(头像)；`adminName`(员工姓名)；`teacherName`(老师姓名)；`adminMobile`(手机号码)；`campusName`(所属门店)；`departmentName`(所属部门)；`status`(状态)；`id`(编辑)
- 线上接口字段：`address`、`adminId`、`adminMobile`、`adminName`、`campusIds`、`campusName`、`campusSort`、`cityCode`、`cityName`、`color`、`cover`、`departmentName`、`departmentOrder`、`description`、`districtCode`、`districtName`、`fullAddress`、`id`、`lat`、`leaderName`、`lnt`、`onlineStatus`、`parentDepartmentId`、`payment`、`phone`、`profile`、`provinceCode`、`provinceName`、`remark`、`sortOrder`、`status`、`subjectIds`、`subjectName`、`subjectNames`、`tagIds`、`tagName`、`tagNames`、`teacherName`、`teachingModes`
- 使用接口：`GET /teach/campus/listCampus`；`GET /teach/subject/listSubject`；`GET /teach/tag/listTeacherTag`；`GET /teach/teacher/listTeacher`；`POST /teach/teacher/saveTeacher`；`GET /department/listDepartment`
- 后端相关类型：`AppCampusResponse`、`AppDepartmentResponse`、`AppSaveTeacherRequest`、`AppSubjectResponse`、`AppTeacherListResponse`、`AppTeacherTagResponse`、`BaseEmptyResponse`、`BaseResponse`、`HttpServletRequest`

### 校区排班 — `/systemModule/myScheduleDate`

- 前端组件：`./SystemModule/MyScheduleDate`
- 前端列：该页 `index.jsx` 未检出 `title/dataIndex` 静态列（可能为表单/详情页）。
- 线上接口字段：`address`、`campusName`、`cityCode`、`cityName`、`districtCode`、`districtName`、`fullAddress`、`id`、`lat`、`lnt`、`payment`、`phone`、`provinceCode`、`provinceName`、`remark`、`sortOrder`、`status`
- 使用接口：`GET /teach/campus/listMyCampus`；`GET /teach/scheduleConfig/listCampusScheduleDate`
- 后端相关类型：`AppCampusResponse`、`AppCampusScheduleDateResponse`、`BaseResponse`、`HttpServletRequest`

### 全部排班 — `/answeringModule/answeringScheduleDate`

- 前端组件：`./AnsweringModule/AnsweringScheduleDate`
- 前端列：`teacherProfile`(老师头像)；`teacherName`(老师名称)；`campusName`(门店)；`fullAddress`(地址)；`reserveGoodsName`(排班时间)；`reserveCampusName`(预约人数)
- 线上接口字段：`campusId`、`campusName`、`classroomName`、`endTime`、`fullAddress`、`id`、`integralPrice`、`maxStudentAmount`、`orderStatus`、`orderUserAmount`、`orderedSeatIds`、`personalFlag`、`price`、`priceQaAmount`、`priceType`、`remainAmount`、`reserveGoodsName`、`scheduleDate`、`startTime`、`status`、`subjectIds`、`teacherCampusFullAddress`、`teacherCampusName`、`teacherIds`、`teacherName`、`teacherProfile`、`teacherScheduleConfigId`、`teachingMode`、`title`、`userOfflineQaId`、`userQaId`
- 使用接口：`GET /teach/scheduleConfig/listScheduleDate`
- 后端相关类型：`AppTeacherScheduleDateResponse`、`BaseResponse`

### 门店 — `/answeringModule/answeringCampus`

- 前端组件：`./AnsweringModule/AnsweringCampus`
- 前端列：`campusName`(门店名称)；`payment`(收款单位)；`provinceName`(地区)；`address`(地址)；`remark`(备注)；`phone`(联系方式)
- 线上接口字段：`address`、`campusName`、`cityCode`、`cityName`、`districtCode`、`districtName`、`fullAddress`、`id`、`lat`、`lnt`、`payment`、`phone`、`provinceCode`、`provinceName`、`remark`、`sortOrder`、`status`
- 使用接口：`GET /teach/campus/listCampus`；`POST /teach/campus/removeCampus`
- 后端相关类型：`AppCampusResponse`、`AppRemoveCampusRequest`、`BaseEmptyResponse`、`BaseResponse`

### 老师 — `/answeringModule/answeringAccount`

- 前端组件：`./AnsweringModule/AnsweringAccount`
- 前端列：`profile`(头像)；`adminName`(员工姓名)；`teacherName`(老师姓名)；`adminMobile`(手机号码)；`campusName`(所属门店)；`departmentName`(所属部门)；`status`(状态)；`id`(编辑)
- 线上接口字段：`address`、`adminId`、`adminMobile`、`adminName`、`campusIds`、`campusName`、`campusSort`、`cityCode`、`cityName`、`color`、`cover`、`departmentName`、`departmentOrder`、`description`、`districtCode`、`districtName`、`fullAddress`、`id`、`lat`、`leaderName`、`lnt`、`onlineStatus`、`parentDepartmentId`、`payment`、`phone`、`profile`、`provinceCode`、`provinceName`、`remark`、`sortOrder`、`status`、`subjectIds`、`subjectName`、`subjectNames`、`tagIds`、`tagName`、`tagNames`、`teacherName`、`teachingModes`
- 使用接口：`GET /teach/campus/listCampus`；`GET /teach/subject/listSubject`；`GET /teach/tag/listTeacherTag`；`GET /teach/teacher/listTeacher`；`POST /teach/teacher/saveTeacher`；`GET /department/listDepartment`
- 后端相关类型：`AppCampusResponse`、`AppDepartmentResponse`、`AppSaveTeacherRequest`、`AppSubjectResponse`、`AppTeacherListResponse`、`AppTeacherTagResponse`、`BaseEmptyResponse`、`BaseResponse`、`HttpServletRequest`

### 科目 — `/answeringModule/answeringSubject`

- 前端组件：`./AnsweringModule/AnsweringSubject`
- 前端列：`subjectName`(学科名称)；`cover`(封面)；`color`(颜色)；`status`(状态)；`id`(编辑)
- 线上接口字段：`color`、`cover`、`id`、`status`、`subjectName`
- 使用接口：`GET /teach/subject/listSubject`；`POST /teach/subject/saveSubject`；`POST /teach/subject/removeSubject`
- 后端相关类型：`AppRemoveSubjectRequest`、`AppSaveSubjectRequest`、`AppSubjectResponse`、`BaseEmptyResponse`、`BaseResponse`

### 老师标签 — `/answeringModule/answeringTeacherTag`

- 前端组件：`./AnsweringModule/AnsweringTeacherTag`
- 前端列：`tagName`(标签名称)；`id`(编辑)
- 线上接口字段：`id`、`tagName`
- 使用接口：`GET /teach/tag/listTeacherTag`；`POST /teach/tag/removeTeacherTag`
- 后端相关类型：`AppRemoveTeacherTagRequest`、`AppTeacherTagResponse`、`BaseEmptyResponse`、`BaseResponse`

### 维护全部排班 — `/answeringModule/settingAllScheduleDate`

- 前端组件：`./AnsweringModule/SettingMyScheduleDate`
- 前端列：`teacherProfile`(老师头像)；`teacherName`(老师名称)；`campusName`(门店)；`fullAddress`(地址)；`reserveGoodsName`(排班时间)；`reserveCampusName`(预约人数)；`id`(删除)
- 线上接口字段：`address`、`adminId`、`adminMobile`、`adminName`、`campusIds`、`campusName`、`campusSort`、`cityCode`、`cityName`、`departmentName`、`description`、`districtCode`、`districtName`、`fullAddress`、`id`、`lat`、`lnt`、`onlineStatus`、`payment`、`phone`、`profile`、`provinceCode`、`provinceName`、`remark`、`sortOrder`、`status`、`subjectIds`、`subjectNames`、`tagIds`、`tagNames`、`teacherName`、`teachingModes`
- 使用接口：`GET /teach/teacher/listTeacher`；`GET /teach/scheduleConfig/listCampusScheduleDateForManual`；`POST /teach/scheduleConfig/saveCampusScheduleDateForManual`；`POST /teach/scheduleConfig/removeCampusScheduleDateForManual`；`POST /teach/scheduleConfig/batchUpdateScheduleDateMaxStudentAmount`；`GET /teach/campus/listMyCampus`
- 后端相关类型：`AppBatchUpdateTeacherScheduleDateMaxStudentRequest`、`AppCampusResponse`、`AppRemoveTeacherScheduleDateRequest`、`AppSaveTeacherScheduleDateRequest`、`AppTeacherListResponse`、`AppTeacherScheduleDateResponse`、`BaseEmptyResponse`、`BaseResponse`、`HttpServletRequest`

### 维护门店排班 — `/answeringModule/settingMyScheduleDate`

- 前端组件：`./AnsweringModule/SettingMyScheduleDate`
- 前端列：`teacherProfile`(老师头像)；`teacherName`(老师名称)；`campusName`(门店)；`fullAddress`(地址)；`reserveGoodsName`(排班时间)；`reserveCampusName`(预约人数)；`id`(删除)
- 线上接口字段：`address`、`adminId`、`adminMobile`、`adminName`、`campusIds`、`campusName`、`campusSort`、`cityCode`、`cityName`、`departmentName`、`description`、`districtCode`、`districtName`、`fullAddress`、`id`、`lat`、`lnt`、`onlineStatus`、`payment`、`phone`、`profile`、`provinceCode`、`provinceName`、`remark`、`sortOrder`、`status`、`subjectIds`、`subjectNames`、`tagIds`、`tagNames`、`teacherName`、`teachingModes`
- 使用接口：`GET /teach/teacher/listTeacher`；`GET /teach/scheduleConfig/listCampusScheduleDateForManual`；`POST /teach/scheduleConfig/saveCampusScheduleDateForManual`；`POST /teach/scheduleConfig/removeCampusScheduleDateForManual`；`POST /teach/scheduleConfig/batchUpdateScheduleDateMaxStudentAmount`；`GET /teach/campus/listMyCampus`
- 后端相关类型：`AppBatchUpdateTeacherScheduleDateMaxStudentRequest`、`AppCampusResponse`、`AppRemoveTeacherScheduleDateRequest`、`AppSaveTeacherScheduleDateRequest`、`AppTeacherListResponse`、`AppTeacherScheduleDateResponse`、`BaseEmptyResponse`、`BaseResponse`、`HttpServletRequest`

### 商品分类 — `/commodityModule/goodsMaterial`

- 前端组件：`./CommodityModule/GoodsMaterial`
- 前端列：`categoryName`(分类名称)
- 线上接口字段：`categoryName`、`id`、`node`、`parentId`、`sortValue`、`subGoodsCategoryList`
- 使用接口：`GET /goods/goodsCategory/listGoodsCategory`；`POST /goods/goodsCategory/deleteGoodsCategory`
- 后端相关类型：`AppDeleteGoodsCategoryRequest`、`AppGoodsCategoryListResponse`、`BaseEmptyResponse`、`BaseResponse`

### 移动店铺装修 — `/weChatModule/wechatPage`

- 前端组件：`./WeChatModule/WechatPage`
- 前端列：该页 `index.jsx` 未检出 `title/dataIndex` 静态列（可能为表单/详情页）。

### 服务商品 — `/marketingModule/demandServiceVideo`

- 前端组件：`./MarketingModule/DemandServiceVideo`
- 前端列：该页 `index.jsx` 未检出 `title/dataIndex` 静态列（可能为表单/详情页）。

### 学习视频 — `/marketingModule/videoList`

- 前端组件：`./MarketingModule/VideoList`
- 前端列：`title`(标题)；`cover`(封面)；`createTime`(创建时间)；`id`(编辑)
- 线上接口字段：`cover`、`createTime`、`id`、`title`、`url`、`viewAmount`
- 使用接口：`GET /goods/video/listVideo`；`GET /common/video/listVideo`；`POST /common/video/removeVideo`
- 后端相关类型：`AppRemoveVideoRequest`、`AppVideoListResponse`、`BaseEmptyResponse`、`BaseResponse`

### 素材管理 — `/marketingModule/manage`

- 前端组件：`./MarketingModule/Manage`
- 前端列：该页 `index.jsx` 未检出 `title/dataIndex` 静态列（可能为表单/详情页）。

### 帖子列表 — `/answeringModule/answeringMutualList`

- 前端组件：`./AnsweringModule/AnsweringMutualList`
- 前端列：`username`(用户)；`userProfile`(头像)；`mobile`(手机号)；`createTime`(提交时间)；`subjectName`(分类)；`collectAmount`(点赞数量)；`checkStatus`(审核状态)；`content`(内容)；`handpickedFlag`(是否置顶)；`status`(是否显示)；`id`(审核)
- 线上接口字段：`color`、`cover`、`id`、`status`、`subjectName`
- 使用接口：`GET /teach/subject/listSubject`；`GET /post/listPostForAdmin`；`POST /post/postChangeHandpicked`；`POST /post/removePost`；`POST /post/postChangeStatus`
- 后端相关类型：`AppPostChangeHandpickedRequest`、`AppPostChangeStatusRequest`、`AppPostListResponse`、`AppRemovePostRequest`、`AppSubjectResponse`、`BaseEmptyResponse`、`BaseResponse`、`HttpServletRequest`

### 评论列表 — `/answeringModule/answeringCommentList`

- 前端组件：`./AnsweringModule/AnsweringCommentList`
- 前端列：`username`(评论用户)；`userProfile`(头像)；`postContent`(帖子)；`content`(评论)；`mobile`(手机号)；`createTime`(提交时间)；`checkStatus`(审核状态)；`id`(审核)
- 线上接口字段：`checkRemark`、`checkStatus`、`commentId`、`content`、`createTime`、`id`、`likeAmount`、`likeFlag`、`ownerFlag`、`postAnswerId`、`postContent`、`postId`、`replyCommentContent`、`replyCommentId`、`replyUserId`、`replyUserName`、`replyUserProfile`、`unLikeAmount`、`unlikeFlag`、`userId`、`userProfile`、`username`
- 使用接口：`GET /post/listPostAnswerCommentForAdmin`；`POST /post/removeCommentForAdmin`
- 后端相关类型：`AppPostAnswerCommentResponse`、`AppRemovePostAnswerCommentRequest`、`BaseEmptyResponse`、`BaseResponse`

### 信息采集 — `/marketingModule/wpsForm`

- 前端组件：`./MarketingModule/WpsForm/WpsList`
- 前端列：该页 `index.jsx` 未检出 `title/dataIndex` 静态列（可能为表单/详情页）。

## 报表

### 老师绩效 — `/order/teacherPerformance`

- 前端组件：`./OrderModule/TeacherPerformance` · pageFieldType：`teacherPerformance`
- 前端列：`coursePerformanceAmount`(课程业绩)；`productOutboundAmount`(产品出库金额)；`rechargeRefundAmount`(充值金退款)；`classHours`(课时小时数)；`goodReviewCnt`(好评数)；`convertCntGe1000`(课程充值转化)；`onlineClassAttendeeCnt`(线上课上课人数)；`conversionRate`(转化率)；`seqNo`(序号)；`reportDate`(日期)；`teacherName`(老师)
- 线上接口字段：`campusId`、`campusName`、`classHours`、`conversionRate`、`convertCntGe1000`、`coursePerformanceAmount`、`enterAdminId`、`goodReviewCnt`、`id`、`onlineClassAttendeeCnt`、`productOutboundAmount`、`rechargeRefundAmount`、`reportDate`、`seqNo`、`teacherName`、`username`
- 使用接口：`GET /order/admin/listTeacherPerformance`；`GET /order/admin/listTeacherPerformanceSummary`；`POST /order/admin/exportTeacherPerformance`；`GET /auth/admin/listAdminSimpleInfo`
- 后端相关类型：`AppListAuthAdminSimpleInfoResponse`、`AppStudioReportQueryRequest`、`AppStudioReportResponse`、`BaseFileUrlResponse`、`BaseResponse`、`HttpServletRequest`

### 好评明细表 — `/order/goodReviewDetail`

- 前端组件：`./OrderModule/GoodReviewDetail`
- 前端列：`seqNo`(序号)；`orderSn`(订单号)；`thirdOrderSn`(第三方订单号)；`username`(用户姓名)；`mobile`(用户手机)；`teacherName`(老师)；`goodsName`(课程名称)；`classTime`(上课时间)
- 线上接口字段：`campusName`、`classTime`、`goodsName`、`mobile`、`orderSn`、`reviewImageUrl`、`seqNo`、`teacherName`、`thirdOrderSn`、`username`
- 使用接口：`GET /order/admin/listGoodReviewDetail`；`POST /order/admin/exportGoodReviewDetail`
- 后端相关类型：`AppStudioReportQueryRequest`、`AppStudioReportResponse`、`BaseFileUrlResponse`、`BaseResponse`、`HttpServletRequest`

### 课时明细表 — `/order/classHoursDetail`

- 前端组件：`./OrderModule/ClassHoursDetail`
- 前端列：`seqNo`(序号)；`teacherName`(老师)；`goodsName`(课程名称)；`classTime`(上课时间)；`classHours`(课时)
- 线上接口字段：`campusName`、`classHours`、`classTime`、`goodsName`、`seqNo`、`teacherName`
- 使用接口：`GET /order/admin/listClassHoursDetail`；`POST /order/admin/exportClassHoursDetail`
- 后端相关类型：`AppStudioReportQueryRequest`、`AppStudioReportResponse`、`BaseFileUrlResponse`、`BaseResponse`、`HttpServletRequest`

### 课程业绩明细表 — `/order/coursePerformanceDetail`

- 前端组件：`./OrderModule/CoursePerformanceDetail`
- 前端列：`seqNo`(序号)；`username`(用户姓名)；`mobile`(用户手机)；`rechargeMoney`(充值金)；`teacherName`(老师)；`firstClassDate`(首课日期)；`payTime`(支付时间)
- 线上接口字段：`campusName`、`firstClassDate`、`mobile`、`payTime`、`rechargeMoney`、`seqNo`、`teacherName`、`username`
- 使用接口：`GET /order/admin/listCoursePerformanceDetail`；`POST /order/admin/exportCoursePerformanceDetail`
- 后端相关类型：`AppStudioReportQueryRequest`、`AppStudioReportResponse`、`BaseFileUrlResponse`、`BaseResponse`、`HttpServletRequest`

### 履约数据 — `/order/fulfillmentData`

- 前端组件：`./OrderModule/FulfillmentData` · pageFieldType：`fulfillmentDataDetail, fulfillmentDataSummary`
- 前端列：`seqNo`(序号)；`actionDate`(日期)；`employeeName`(员工姓名)；`platformName`(订单来源)；`inboundTotal`(入库总数)；`sameDayReserveCount`(当日预约量)；`historyReserveCount`(历史预约量)；`verifySalesCount`(核销量)；`cancelReserveCount`(取消预约量)；`orderSource`(订单来源)；`orderSn`(订单号)；`thirdOrderSn`(三方订单号)；`eventType`(事件)；`reserveType`(预约类型)；`operatorName`(操作人)；`operationTime`(操作时间)
- 线上接口字段：`actionDate`、`adminId`、`cancelReserveCount`、`employeeName`、`eventType`、`historyReserveCount`、`id`、`inboundTotal`、`operationTime`、`operatorName`、`orderSn`、`orderSource`、`platformName`、`reserveType`、`sameDayReserveCount`、`seqNo`、`thirdOrderSn`、`username`、`verifySalesCount`
- 使用接口：`GET /order/admin/listFulfillmentDataSummary`；`GET /order/admin/listFulfillmentDataDetail`；`POST /order/admin/exportFulfillmentData`；`POST /order/admin/updateFulfillmentEventOperator`；`GET /auth/admin/listAdminSimpleInfo`
- 后端相关类型：`AppListAuthAdminSimpleInfoResponse`、`AppStudioReportQueryRequest`、`AppStudioReportResponse`、`AppUpdateFulfillmentOperatorRequest`、`BaseEmptyResponse`、`BaseFileUrlResponse`、`BaseResponse`、`HttpServletRequest`

### Studio业绩 — `/order/studioPerformance`

- 前端组件：`./OrderModule/StudioPerformance`
- 前端列：`onlineSalesCnt`(线上引流订单)；`onlineOrderAmount`(线上引流订单金额)；`onlineFullPriceOrderCnt`(线上正价课订单)；`onlineFullPriceOrderAmount`(线上正价课订单金额)；`cosmeticReceivedAmount`(化妆品实收)；`cosmeticOrderCntGe1000`(化妆品订单(实收>=1000))；`rechargeAmount`(二转充值金)；`rechargeCntGe1000`(二转充值订单数(>=1000))；`onlineFullPriceCourseConsumeAmount`(线上正价课程消费)；`courseConsumeAmount`(线下正价课程消费)；`seqNo`(序号)；`payMonth`(日期(月))；`teacherName`(发放人)
- 线上接口字段：`campusId`、`campusName`、`classHours`、`cosmeticOrderCntGe1000`、`cosmeticReceivedAmount`、`courseConsumeAmount`、`enterAdminId`、`goodReviewCnt`、`onlineFullPriceCourseConsumeAmount`、`onlineFullPriceOrderAmount`、`onlineFullPriceOrderCnt`、`onlineOrderAmount`、`onlineSalesCnt`、`payMonth`、`rechargeAmount`、`rechargeCntGe1000`、`seqNo`、`teacherName`
- 使用接口：`GET /order/admin/listStudioPerformance`；`GET /order/admin/listStudioPerformanceSummary`；`POST /order/admin/exportStudioPerformance`
- 后端相关类型：`AppStudioReportQueryRequest`、`AppStudioReportResponse`、`BaseFileUrlResponse`、`BaseResponse`、`HttpServletRequest`

### Studio业绩(财务) — `/order/studioPerformanceFinance`

- 前端组件：`./OrderModule/StudioPerformance`
- 前端列：`onlineSalesCnt`(线上引流订单)；`onlineOrderAmount`(线上引流订单金额)；`onlineFullPriceOrderCnt`(线上正价课订单)；`onlineFullPriceOrderAmount`(线上正价课订单金额)；`cosmeticReceivedAmount`(化妆品实收)；`cosmeticOrderCntGe1000`(化妆品订单(实收>=1000))；`rechargeAmount`(二转充值金)；`rechargeCntGe1000`(二转充值订单数(>=1000))；`onlineFullPriceCourseConsumeAmount`(线上正价课程消费)；`courseConsumeAmount`(线下正价课程消费)；`seqNo`(序号)；`payMonth`(日期(月))；`teacherName`(发放人)
- 线上接口字段：`campusId`、`campusName`、`classHours`、`cosmeticOrderCntGe1000`、`cosmeticReceivedAmount`、`courseConsumeAmount`、`enterAdminId`、`goodReviewCnt`、`onlineFullPriceCourseConsumeAmount`、`onlineFullPriceOrderAmount`、`onlineFullPriceOrderCnt`、`onlineOrderAmount`、`onlineSalesCnt`、`payMonth`、`rechargeAmount`、`rechargeCntGe1000`、`seqNo`、`teacherName`
- 使用接口：`GET /order/admin/listStudioPerformance`；`GET /order/admin/listStudioPerformanceSummary`；`POST /order/admin/exportStudioPerformance`
- 后端相关类型：`AppStudioReportQueryRequest`、`AppStudioReportResponse`、`BaseFileUrlResponse`、`BaseResponse`、`HttpServletRequest`

### 产品出库明细 — `/order/productOutboundDetail`

- 前端组件：`./OrderModule/ProductOutboundDetail`
- 前端列：`seqNo`(序号)；`username`(姓名)；`mobile`(手机)；`outboundMonth`(出库月份)；`goodsCode`(商品编号)；`goodsName`(商品名称)；`goodsAmount`(数量)；`outboundAmount`(出库金额)；`status`(状态)
- 线上接口字段：`campusId`、`campusName`、`goodsAmount`、`goodsCode`、`goodsName`、`mobile`、`orderSn`、`outboundAmount`、`outboundMonth`、`seqNo`、`status`、`username`
- 使用接口：`GET /order/admin/listProductOutboundDetail`；`POST /order/admin/exportProductOutboundDetail`
- 后端相关类型：`AppStudioReportQueryRequest`、`AppStudioReportResponse`、`BaseFileUrlResponse`、`BaseResponse`、`HttpServletRequest`

### 线上订单消费 — `/order/onlineOrderConsume`

- 前端组件：`./OrderModule/OnlineOrderConsume` · pageFieldType：`onlineOrderConsumeDetail, onlineOrderConsumeSummary`
- 前端列：`payMonth`(月份)；`lastMonthRemainAmount`(上月线上正价课剩余金额)；`onlineDrainageAmount`(线上引流课金额)；`onlineFullPriceAmount`(线上正价课金额)；`onlineDrainageConsumeAmount`(线上引流课程消费)；`onlineFullPriceConsumeAmount`(线上正价课程消费)；`onlineFullPriceRefundAmount`(线上正价课退款)；`onlineFullPriceRemainAmount`(线上正价课程余额)；`onlineDrainageAfterClassRefund`(线上引流课上课后退款)；`onlineFullPriceAfterClassRefund`(线上正价课上课后退款)；`seqNo`(序号)；`platformName`(动账方式)；`studentName`(学员姓名)；`mobile`(电话号码)；`verifyAdminName`(核销归属人)；`reserveTeacherName`(课程预约老师)；`onlineFullPriceNotAttendedRefund`(线上正价课未上课程退款)
- 使用接口：`POST /order/admin/listOnlineOrderConsumeSummary`；`POST /order/admin/listOnlineOrderConsumeDetail`；`POST /order/admin/exportOnlineOrderConsume`
- 后端相关类型：`AppStudioReportQueryRequest`、`AppStudioReportResponse`、`BaseFileUrlResponse`、`BaseResponse`、`HttpServletRequest`

### 课程充值消费 — `/order/studioCourseRechargeConsume`

- 前端组件：`./OrderModule/StudioCourseRechargeConsume`
- 前端列：该页 `index.jsx` 未检出 `title/dataIndex` 静态列（可能为表单/详情页）。

### 产品充值消费 — `/order/studioProductRechargeConsume`

- 前端组件：`./OrderModule/StudioProductRechargeConsume`
- 前端列：该页 `index.jsx` 未检出 `title/dataIndex` 静态列（可能为表单/详情页）。

## 设置 

### 开发参数配置 — `/systemModule/developerParamConfig`

- 前端组件：`./SystemModule/DeveloperParamConfig`
- 前端列：`paramName`(参数名称)；`paramKey`(平台)；`paramGroup`(分组)；`paramType`(类型)；`paramValue`(当前值)；`status`(状态)
- 线上接口字段：`paramGroup`、`paramKey`、`paramName`、`paramType`、`paramValue`、`remark`、`status`
- 使用接口：`GET /system/developerParamConfig/list`；`POST /system/developerParamConfig/update`；`POST /system/developerParamConfig/updateStatus`；`POST /system/developerParamConfig/testWebhook`；`GET /system/developerParamConfig/notifyPlaceholders`；`GET /user/list`
- 后端相关类型：`AppDeveloperParamConfigResponse`、`AppNotifyPlaceholderResponse`、`AppTestDeveloperWebhookRequest`、`AppTestDeveloperWebhookResponse`、`AppUpdateDeveloperParamRequest`、`AppUpdateDeveloperParamStatusRequest`、`BaseEmptyResponse`、`BaseResponse`、`HttpServletRequest`

### 通知管理 — `/systemModule/notification`

- 前端组件：`./SystemModule/Notification`
- 前端列：`type`(类型)；`title`(标题)；`senderAdminName`(发送人)；`createTime`(接收/送达/已读)；`adminName`(管理员)；`deliveredFlag`(送达)；`readFlag`(已读)；`deliveredTime`(送达时间)；`readTime`(已读时间)
- 线上接口字段：`channels`、`content`、`createTime`、`deliveredCount`、`deliveredFlag`、`id`、`readCount`、`readFlag`、`recipientCount`、`recipientId`、`senderAdminId`、`senderAdminName`、`status`、`title`、`type`、`username`
- 使用接口：`GET /auth/admin/listAdminSimpleInfo`；`POST /system/notification/send`；`GET /system/notification/list`；`GET /system/notification/recipientList`
- 后端相关类型：`AppListAuthAdminSimpleInfoResponse`、`AppNotificationListResponse`、`AppNotificationRecipientListResponse`、`AppSendNotificationRequest`、`AppSendNotificationResponse`、`BaseResponse`、`HttpServletRequest`

### 社群轮播 — `/marketingModule/bannerList`

- 前端组件：`./MarketingModule/BannerList`
- 前端列：`cover`(封面)；`weight`(权重)；`status`(状态)
- 线上接口字段：`adminName`、`bannerName`、`cover`、`createTime`、`id`、`jumpType`、`jumpUrl`、`pageName`、`pageType`、`param`、`status`、`weight`
- 使用接口：`GET /common/banner/listBanner`；`GET /common/pageConfig/listPageConfig`
- 后端相关类型：`AppBannerListResponse`、`AppPageConfigListResponse`、`BaseResponse`

### 验证码 — `/systemModule/smsSetting`

- 前端组件：`./SystemModule/SmsSetting`
- 前端列：该页 `index.jsx` 未检出 `title/dataIndex` 静态列（可能为表单/详情页）。
- 使用接口：`POST /common/sms/sendSmsCodeBack`；`POST /common/sms/sendSmsCodeBack`

### 部门管理 — `/systemModule/warbandDepartment`

- 前端组件：`./SystemModule/WarbandDepartment`
- 前端列：`departmentName`(部门名称)；`leaderName`(部门负责人)
- 线上接口字段：`departmentName`、`departmentOrder`、`id`、`leaderName`、`parentDepartmentId`
- 使用接口：`GET /department/listDepartment`；`POST /department/deleteDepartment`
- 后端相关类型：`AppDeleteDepartmentRequest`、`AppDepartmentResponse`、`BaseEmptyResponse`、`BaseResponse`

### 账号管理 — `/systemModule/accountSetting`

- 前端组件：`./SystemModule/AccountSetting`
- 前端列：该页 `index.jsx` 未检出 `title/dataIndex` 静态列（可能为表单/详情页）。
