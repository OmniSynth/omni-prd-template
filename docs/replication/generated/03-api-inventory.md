# 接口清单（前端 services → 后端 controller）

> 从 `omni-synth-frontend/admin/src/services/*.js` 静态提取；
> 后端映射从 `omni-synth-server/**/controller/**/*.java` 的 `@RequestMapping/@GetMapping/@PostMapping` 提取。
> HTTP 方法以前端调用为准；含 `save/update/delete/export/send/sync` 的接口未做线上调用。

> 共 377 个前端接口，其中 184 个在当前后端仓库未找到对应控制器；
> 多见于历史遗留 service（如直播/ GPT 模块）。表中 `backend=-` 即属于此类，复刻范围需逐项确认。

## `omni-synth-frontend/admin/src/services/AnsweringServices.js`

| fn | method | endpoint | backend |
|---|---|---|---|
| `fetchTempUpgradePlanRecord` | GET | `/marketing/tempUpgradePlanRecord/listTempUpgradePlanRecord` | - |
| `fetchListMyChatTitle` | GET | `/gpt/listMyChatTitle` | - |
| `fetchListTitleChat` | GET | `/gpt/listTitleChat` | - |
| `fakeAdminStartChat` | POST | `/gpt/adminStartChat` | - |
| `fakeRemoveChatTitle` | POST | `/gpt/removeChatTitle` | - |
| `fakeRenameChatTitle` | POST | `/gpt/renameChatTitle` | - |
| `fakeLikeChat` | POST | `/gpt/likeChat` | - |
| `fetchAnalysisMyChatTitle` | GET | `/user/ai/analysis/listMyChatTitle` | - |
| `fetchAnalysisListTitleChat` | GET | `/user/ai/analysis/listTitleChat` | - |
| `fakeAnalysisSaveUserAiAnalysisChatTitleWithChat` | POST | `/user/ai/analysis/saveUserAiAnalysisChatTitleWithChat` | - |
| `fakeAdminChat` | POST | `/gpt/saveChat` | - |
| `fakeAnalysisRenameChatTitle` | POST | `/user/ai/analysis/renameChatTitle` | - |
| `fakeAnalysisRemoveChatTitle` | POST | `/user/ai/analysis/removeChatTitle` | - |
| `fetchChatByAiChatId` | GET | `/gpt/getChatByAiChatId` | - |
| `fetchListCampus` | GET | `/teach/campus/listCampus` | CampusController.listCampus |
| `fakeSaveCampus` | POST | `/teach/campus/saveCampus` | CampusController.saveCampus |
| `fakeRemoveCampus` | POST | `/teach/campus/removeCampus` | CampusController.removeCampus |
| `fetchListCampusClassroom` | GET | `/teach/campusClassroom/listCampusClassroom` | CampusClassroomController.listCampusClassroom |
| `fakeSaveCampusClassroom` | POST | `/teach/campusClassroom/saveCampusClassroom` | CampusClassroomController.saveCampusClassroom |
| `fakeRemoveCampusClassroom` | POST | `/teach/campusClassroom/removeCampusClassroom` | CampusClassroomController.removeCampusClassroom |
| `fetchListSchedule` | GET | `/teach/schedule/listSchedule` | ScheduleController.listSchedule |
| `fakeSaveSchedule` | POST | `/teach/schedule/saveSchedule` | ScheduleController.saveSchedule |
| `fakeRemoveSchedule` | POST | `/teach/schedule/removeSchedule` | ScheduleController.removeSchedule |
| `fetchListSubject` | GET | `/teach/subject/listSubject` | SubjectController.listSubject |
| `fakeSaveSubject` | POST | `/teach/subject/saveSubject` | SubjectController.saveSubject |
| `fakeRemoveSubject` | POST | `/teach/subject/removeSubject` | SubjectController.removeSubject |
| `fetchListTeacherTag` | GET | `/teach/tag/listTeacherTag` | TeacherTagController.listTeacherTag |
| `fakeSaveTeacherTag` | POST | `/teach/tag/saveTeacherTag` | TeacherTagController.saveTeacherTag |
| `fakeRemoveTeacherTag` | POST | `/teach/tag/removeTeacherTag` | TeacherTagController.removeTeacherTag |
| `fetchListTeacher` | GET | `/teach/teacher/listTeacher` | TeacherController.listTeacher |
| `fetchTeacherDetail` | GET | `/teach/teacher/getTeacherDetail` | TeacherController.getTeacherDetail |
| `fakeSaveTeacher` | POST | `/teach/teacher/saveTeacher` | TeacherController.saveTeacher |
| `fakeSaveTeacherCampusSort` | POST | `/teach/teacher/saveTeacherCampusSort` | TeacherController.saveTeacherCampusSort |
| `fakeSetRecommended` | POST | `/teach/setRecommended` | - |
| `fakeEnableTeacher` | POST | `/teach/enableTeacher` | - |
| `fakeDisableTeacher` | POST | `/teach/disableTeacher` | - |
| `fetchListTeacherQaConfig` | GET | `/teach/qaConfig/listTeacherQaConfig` | - |
| `fakeSaveTeacherQaConfig` | POST | `/teach/teachingModeConfig/saveTeacherTeachingModeConfig` | TeacherTeachingModeConfigController.saveTeacherTeachingModeConfig |
| `fetchListTeacherSchedule` | GET | `/teach/scheduleConfig/listTeacherSchedule` | TeacherScheduleConfigController.listTeacherSchedule |
| `fetchTeacherScheduleDetail` | GET | `/teach/scheduleConfig/getTeacherScheduleDetail` | TeacherScheduleConfigController.getTeacherScheduleDetail |
| `fakeSaveTeacherScheduleConfig` | POST | `/teach/scheduleConfig/saveTeacherScheduleConfig` | TeacherScheduleConfigController.saveTeacherScheduleConfig |
| `fetchGetSubjectQaConfig` | GET | `/subjectQa/getSubjectQaConfig` | - |
| `fakeSaveSubjectQaConfig` | POST | `/subjectQa/saveSubjectQaConfig` | - |
| `fetchListUserQaAmountPriceConfig` | GET | `/userQaPrice/listUserQaAmountPriceConfig` | - |
| `fetchUserQaAmountPriceConfigDetail` | GET | `/userQaPrice/getUserQaAmountPriceConfigDetail` | - |
| `fakeSaveUserQaAmountPriceConfig` | POST | `/userQaPrice/saveUserQaAmountPriceConfig` | - |
| `fakeRemoveUserQaAmountPriceConfig` | POST | `/userQaPrice/removeUserQaAmountPriceConfig` | - |
| `fetchCheckChatFlag` | GET | `/gpt/checkChatFlag` | - |
| `fetchListUserQa` | GET | `/userQa/listUserQa` | - |
| `fetchListLastUserQaRecord` | GET | `/userQa/listLastUserQaRecord` | - |
| `fakeChatUserQa` | POST | `/userQa/chatUserQa` | - |
| `fetchUserQaRecord` | GET | `/userQa/listUserQaRecord` | - |
| `fetchUserHelpQaForAdmin` | GET | `/post/listPostForAdmin` | PostController.listPostForAdmin |
| `fakeUserQaChangeHandpicked` | POST | `/userQa/userQaChangeHandpicked` | - |
| `fakeSaveHelpQaAnswer` | POST | `/helpQa/saveHelpQaAnswer` | - |
| `fetchListUserHelpQaAnswerForAdmin` | GET | `/post/listPostAnswerForAdmin` | PostController.listPostAnswerForAdmin |
| `fetchUserHelpQaAnswerCommentForAdmin` | GET | `/post/listPostAnswerCommentForAdmin` | PostController.listPostAnswerCommentForAdmin |
| `fetchUserHelpQaAnswerByIdForAdmin` | GET | `/post/getPostAnswerByIdForAdmin` | PostController.getPostAnswerByIdForAdmin |
| `fakeUserHelpQaChangeHandpicked` | POST | `/post/postChangeHandpicked` | PostController.postChangeHandpicked |
| `fakeUserQaChangeTeacher` | POST | `/userQa/userQaChangeTeacher` | - |
| `fetchListQaAmountRecord` | GET | `/userQa/listQaAmountRecord` | - |
| `fakeCheckPost` | POST | `/post/checkPost` | PostController.checkPost |
| `fakeCheckComment` | POST | `/post/checkComment` | PostController.checkComment |
| `fakeRemovePost` | POST | `/post/removePost` | PostController.removePost |
| `fakeRemoveComment` | POST | `/post/removeCommentForAdmin` | PostController.removeCommentForAdmin |
| `fetchTeacherScheduleDateForCustomer` | GET | `/teach/scheduleConfig/listTeacherScheduleDateForCustomer` | TeacherScheduleConfigController.listTeacherScheduleDate |
| `fakePostChangeStatus` | POST | `/post/postChangeStatus` | PostController.postChangeStatus |
| `fetchListPostLikeOperation` | GET | `/post/listPostCollectOperation` | PostController.listPostLikeOperation |
| `fetchListTeacherByGoodsId` | GET | `/teach/teacher/listTeacherByGoodsId` | TeacherController.listTeacherByOrder |
| `fetchListTeacherGoodsAndCampus` | GET | `/teach/teacher/listTeacherGoodsAndCampus` | TeacherController.listTeacherGoodsAndCampus |
| `fetchListScheduleDate` | GET | `/teach/scheduleConfig/listScheduleDate` | TeacherScheduleConfigController.listScheduleDate |
| `fetchListCampusScheduleDateForManual` | GET | `/teach/scheduleConfig/listCampusScheduleDateForManual` | TeacherScheduleConfigController.listCampusScheduleDateForManual |
| `fakeSaveCampusScheduleDateForManual` | POST | `/teach/scheduleConfig/saveCampusScheduleDateForManual` | TeacherScheduleConfigController.saveCampusScheduleDateForManual |
| `fakeRemoveCampusScheduleDateForManual` | POST | `/teach/scheduleConfig/removeCampusScheduleDateForManual` | TeacherScheduleConfigController.removeCampusScheduleDateForManual |
| `fakeBatchUpdateScheduleDateMaxStudentAmount` | POST | `/teach/scheduleConfig/batchUpdateScheduleDateMaxStudentAmount` | TeacherScheduleConfigController.batchUpdateScheduleDateMaxStudentAmount |

## `omni-synth-frontend/admin/src/services/CommodityServices.js`

| fn | method | endpoint | backend |
|---|---|---|---|
| `fetchListGoodsCategory` | GET | `/goods/goodsCategory/listGoodsCategory` | GoodsCategoryController.listGoodsCategory |
| `fakeInsertGoodsCategory` | POST | `/goods/goodsCategory/insertGoodsCategory` | GoodsCategoryController.insertGoodsCategory |
| `fakeUpdateGoodsCategory` | POST | `/goods/goodsCategory/updateGoodsCategory` | GoodsCategoryController.updateGoodsCategory |
| `fakeDeleteGoodsCategory` | POST | `/goods/goodsCategory/deleteGoodsCategory` | GoodsCategoryController.deleteGoodsCategory |
| `fetchListOfflineGoods` | GET | `/goods/offlineGoods/listOfflineGoods` | - |
| `fetchOfflineGoodsDetail` | GET | `/goods/offlineGoods/getOfflineGoodsDetail` | - |
| `fakeDeleteOfflineGoods` | POST | `/goods/offlineGoods/deleteOfflineGoods` | - |
| `fakeDownOfflineGoods` | POST | `/goods/offlineGoods/downOfflineGoods` | - |
| `fakeSaveOfflineGoods` | POST | `/goods/offlineGoods/saveOfflineGoods` | - |
| `fakeUpOfflineGoods` | POST | `/goods/offlineGoods/upOfflineGoods` | - |
| `fakeCheckChangeSku` | POST | `/goods/checkChangeSku` | - |
| `fakeCheckRemoveGoods` | POST | `/goods/checkRemoveGoods` | GoodsController.checkRemoveGoods |

## `omni-synth-frontend/admin/src/services/ExpressTemplateServices.js`

| fn | method | endpoint | backend |
|---|---|---|---|
| `fetchListExpressTemplate` | GET | `/common/expressTemplate/listExpressTemplate` | - |
| `fakeDeleteExpressTemplate` | POST | `/common/expressTemplate/deleteExpressTemplate` | - |
| `fakeSaveExpressTemplate` | POST | `/common/expressTemplate/saveExpressTemplate` | - |
| `fetchListExpress` | GET | `/express/listExpress` | - |
| `fakeSendExpress` | POST | `/express/sendExpress` | - |
| `fetchListExpressCompany` | GET | `/common/expressCompany/listExpressCompany` | - |

## `omni-synth-frontend/admin/src/services/LiveStreamingServices.js`

| fn | method | endpoint | backend |
|---|---|---|---|
| `fakeUpdateMaterCategory` | POST | `/materialCategory/updateMaterialCategory` | MaterialCategoryController.updateMaterialCategory |
| `fakeInsertMaterialCategory` | POST | `/materialCategory/insertMaterialCategory` | MaterialCategoryController.insertMaterialCategory |
| `fakeDeleteMaterialCategory` | POST | `/materialCategory/deleteMaterialCategory` | MaterialCategoryController.deleteMaterialCategory |
| `fetchListMaterialCategory` | GET | `/materialCategory/listMaterialCategory` | MaterialCategoryController.listMaterialCategory |
| `fakeUserCollectionDoAction` | POST | `/marketing/informationCollection/userCollectionDoAction` | InformationCollectionController.userCollectionDoAction |
| `fakeUpdateMater` | POST | `/material/updateMaterial` | MaterialController.updateMaterial |
| `fakeInsertMaterial` | POST | `/material/insertMaterial` | MaterialController.insertMaterial |
| `fakeChangeMaterialStatus` | POST | `/material/changeMaterialStatus` | MaterialController.changeMaterialStatus |
| `fetchListMaterial` | GET | `/material/listMaterial` | MaterialController.listMaterial |
| `fetchGetMaterialDetail` | GET | `/material/getMaterialDetail` | MaterialController.getMaterialDetail |
| `fetchGoodsMarketingInfo` | GET | `/goods/getGoodsMarketingInfo` | - |
| `fakeSaveGoodsMarketingInfo` | POST | `/goods/saveGoodsMarketingInfo` | - |
| `fakeInformationCollection` | POST | `/marketing/informationCollection/insertInformationCollection` | InformationCollectionController.insertInformationCollection |
| `fetchInformationCollection` | GET | `/marketing/informationCollection/listInformationCollection` | InformationCollectionController.listInformationCollection |
| `fetchInformationCollectionDetail` | GET | `/marketing/informationCollection/getInformationCollectionDetail` | InformationCollectionController.getInformationCollectionDetail |
| `fakeUpdateInformationCollection` | POST | `/marketing/informationCollection/updateInformationCollection` | InformationCollectionController.updateInformationCollection |
| `fakeDeleteInformationCollection` | POST | `/marketing/informationCollection/deleteInformationCollection` | InformationCollectionController.deleteInformationCollection |
| `fakeEnableInformation` | POST | `/marketing/informationCollection/enableInformationCollection` | InformationCollectionController.enableInformationCollection |
| `fakeDisableInformation` | POST | `/marketing/informationCollection/disableInformationCollection` | InformationCollectionController.disableInformationCollection |
| `fetchDirectLive` | GET | `/goods/directLive/listDirectLive` | - |
| `fetchDirectLiveDetail` | GET | `/goods/directLive/getDirectLiveDetail` | - |
| `fakeInsertDirectLive` | POST | `/goods/directLive/saveDirectLive` | - |
| `fakeUpDirectLiveGoods` | POST | `/goods/directLive/upDirectLiveGoods` | - |
| `fakeDownDirectLiveGoods` | POST | `/goods/directLive/downDirectLiveGoods` | - |
| `fakeDeleteDirectLive` | POST | `/goods/directLive/deleteDirectLiveGoods` | - |
| `fakeVideoCourseGoods` | POST | `/goods/videoCourse/upVideoCourseGoods` | - |
| `fakeVideoDownVideoCourseGoods` | POST | `/goods/videoCourse/downVideoCourseGoods` | - |
| `fakeSaveVideoCourse` | POST | `/goods/videoCourse/saveVideoCourse` | - |
| `fakedDeleteVideoCourseGoods` | POST | `/goods/videoCourse/deleteVideoCourseGoods` | - |
| `fetchListVideoCourse` | GET | `/goods/videoCourse/listVideoCourse` | - |
| `fetchVideoCourseDetail` | GET | `/goods/videoCourse/getVideoCourseDetail` | - |
| `fakeUpVideoGoods` | POST | `/goods/video/upVideoGoods` | - |
| `fakeDownVideoGoods` | POST | `/goods/video/downVideoGoods` | - |
| `fakeSaveVideo` | POST | `/goods/video/saveVideo` | - |
| `fakedDeleteVideo` | POST | `/goods/video/deleteVideoGoods` | - |
| `fetchListVideo` | GET | `/goods/video/listVideo` | - |
| `fetchVideoDetail` | GET | `/goods/video/getVideoDetail` | - |
| `fetchGoodsContent` | GET | `/goods/listGoodsContent` | - |
| `fakeRemoveGoodsSection` | POST | `/goods/removeGoodsSection` | - |
| `fakeSaveGoodsSection` | POST | `/goods/saveGoodsSection` | - |
| `fakeSaveGoodsContent` | POST | `/goods/saveGoodsContent` | - |
| `fakeRemoveGoodsContent` | POST | `/goods/removeGoodsContent` | - |
| `fetchListLive` | GET | `/goods/live/listLive` | - |
| `fetchLiveDetail` | GET | `/goods/live/getLiveDetail` | - |
| `fakeDeleteLiveGoods` | POST | `/goods/live/deleteLiveGoods` | - |
| `fakeDownLiveGoods` | POST | `/goods/live/downLiveGoods` | - |
| `fakeSaveLive` | POST | `/goods/live/saveLive` | - |
| `fakeUpLiveGoods` | POST | `/goods/live/upLiveGoods` | - |
| `fetchListLiveCourse` | GET | `/goods/liveCourse/listLiveCourse` | - |
| `fetchLiveCourseDetail` | GET | `/goods/liveCourse/getLiveCourseDetail` | - |
| `fakeDeleteLiveCourseGoods` | POST | `/goods/liveCourse/deleteLiveCourseGoods` | - |
| `fakeDownLiveCourseGoods` | POST | `/goods/liveCourse/downLiveCourseGoods` | - |
| `fakeSaveLiveCourse` | POST | `/goods/liveCourse/saveLiveCourse` | - |
| `fakeUpCourseGoods` | POST | `/goods/liveCourse/upLiveCourseGoods` | - |
| `fakeDropMaterialCategory` | POST | `/materialCategory/dropMaterialCategory` | MaterialCategoryController.dropMaterialCategory |
| `fetchListGoodsSecKill` | GET | `/goods/listGoodsSecKill` | - |
| `fetchGoodsSecKillDetail` | GET | `/goods/getGoodsSecKillDetail` | - |
| `fakeGoodsSecKill` | POST | `/goods/saveGoodsSecKill` | - |
| `fakeDeleteGoodsSecKill` | POST | `/goods/deleteGoodsSecKill` | - |
| `fetchLotteryDetail` | GET | `/goods/lottery/getLotteryDetail` | - |
| `fakeDisableGoodsLottery` | POST | `/goods/lottery/disableGoodsLottery` | - |
| `fakeEnableGoodsLottery` | POST | `/goods/lottery/enableGoodsLottery` | - |
| `fakeSaveGoodsLottery` | POST | `/goods/lottery/saveGoodsLottery` | - |
| `fetchDirectLiveInteractionInfo` | GET | `/goods/directLive/getDirectLiveInteractionInfo` | - |
| `fakeSaveGoodsCommerce` | POST | `/goods/commerce/saveGoodsCommerce` | - |
| `fakeEnableGoodsCommerce` | POST | `/goods/commerce/enableGoodsCommerce` | - |
| `fakeEnableGoodsCommerceGoods` | POST | `/goods/commerce/enableGoodsCommerceGoods` | - |
| `fakeDisableGoodsCommerce` | POST | `/goods/commerce/disableGoodsCommerce` | - |
| `fakeDisableGoodsCommerceGoods` | POST | `/goods/commerce/disableGoodsCommerceGoods` | - |
| `fakeDeleteGoodsCommerceGoods` | POST | `/goods/commerce/deleteGoodsCommerceGoods` | - |
| `fakeSortGoodsCommerce` | POST | `/goods/commerce/sortGoodsCommerce` | - |
| `fakeGoodsContent` | POST | `/goods/sortGoodsContent` | - |
| `fetchPushAndLiveUrl` | GET | `/goods/getPushAndLiveUrl` | - |
| `fetchOnlineUserTrendData` | GET | `/goods/data/getOnlineUserTrendData` | - |
| `fetchLiveData` | GET | `/goods/data/getLiveData` | - |
| `fetchGoodsLotteryPrizeUser` | GET | `/goods/lottery/listGoodsLotteryPrizeUser` | - |
| `fetchUserInformationCollection` | GET | `/marketing/informationCollection/listUserInformationCollection` | InformationCollectionController.listUserInformationCollection |
| `fetchGetShareInfo` | GET | `/common/share/getShareInfo` | - |
| `fetchFaceToFace` | GET | `/goods/faceToFace/listFaceToFace` | - |
| `fetchFaceToFaceDetail` | GET | `/goods/faceToFace/getFaceToFaceDetail` | - |
| `fakeSaveFaceToFace` | POST | `/goods/faceToFace/saveFaceToFace` | - |
| `fakeUpFaceToFaceGoods` | POST | `/goods/faceToFace/upFaceToFaceGoods` | - |
| `fakeDeleteFaceToFaceGoods` | POST | `/goods/faceToFace/deleteFaceToFaceGoods` | - |
| `fakeDownFaceToFaceGoods` | POST | `/goods/faceToFace/downFaceToFaceGoods` | - |
| `fakeGoodsPrice` | POST | `/goods/editGoodsPrice` | GoodsController.editGoodsPrice |
| `fetchGoodsAuth` | GET | `/goods/auth/getGoodsAuth` | - |
| `fakeGoodsAuth` | POST | `/goods/auth/saveGoodsAuth` | - |
| `fakeDeleteGoodsAuth` | POST | `/goods/auth/deleteGoodsAuth` | - |
| `fetchGoodsWhiteList` | GET | `/goods/auth/listGoodsWhiteList` | - |
| `fakeDeleteGoodsWhitelist` | POST | `/goods/auth/deleteGoodsWhitelist` | - |
| `fakeSaveGoodsWhitelist` | POST | `/goods/auth/saveGoodsWhitelist` | - |
| `fetchGoodsByIds` | GET | `/goods/listGoodsByIds` | GoodsController.listGoods |
| `fakeExportUserInformationCollection` | POST | `/marketing/informationCollection/exportUserInformationCollection` | InformationCollectionController.exportUserInformationCollection |
| `fetchLiveInteractionInfo` | GET | `/goods/live/getLiveInteractionInfo` | - |
| `fetchListService` | GET | `/goods/service/listService` | GoodsServiceController.listService |
| `fetchServiceDetail` | GET | `/goods/service/getServiceDetail` | GoodsServiceController.getServiceDetail |
| `fakeUpServiceGoods` | POST | `/goods/service/upServiceGoods` | GoodsServiceController.upServiceGoods |
| `fakeDownServiceGoods` | POST | `/goods/service/downServiceGoods` | GoodsServiceController.downServiceGoods |
| `fakeSaveService` | POST | `/goods/service/saveService` | GoodsServiceController.saveService |
| `fakeBatchUpdateServiceTeacher` | POST | `/goods/service/batchUpdateServiceTeacher` | GoodsServiceController.batchUpdateServiceTeacher |
| `fakeDeleteServiceGoods` | POST | `/goods/service/deleteServiceGoods` | GoodsServiceController.deleteService |

## `omni-synth-frontend/admin/src/services/LoginServices.js`

| fn | method | endpoint | backend |
|---|---|---|---|
| `fakeLoginByPassword` | POST | `/auth/loginByPassword` | IndexController.loginByPassword |
| `fakeLoginByVerification` | POST | `/auth/loginByVerification` | IndexController.loginByVerification |
| `fakeLoginOut` | POST | `/auth/loginOut` | IndexController.loginOut |
| `fakeResetPassword` | POST | `/auth/resetPassword` | IndexController.resetPassword |
| `fetchListLoginAdminAccess` | GET | `/auth/listLoginAdminAccess` | IndexController.listLoginAdminAccess |
| `fakeSendSmsCodeBack` | POST | `/common/sms/sendSmsCodeBack` | - |

## `omni-synth-frontend/admin/src/services/MarketingModule.js`

| fn | method | endpoint | backend |
|---|---|---|---|
| `fakeInformationCollection` | POST | `/marketing/informationCollection/insertInformationCollection` | InformationCollectionController.insertInformationCollection |
| `fetchInformationCollection` | GET | `/marketing/informationCollection/listInformationCollection` | InformationCollectionController.listInformationCollection |
| `fetchInformationCollectionDetail` | GET | `/marketing/informationCollection/getInformationCollectionDetail` | InformationCollectionController.getInformationCollectionDetail |
| `fakeUpdateInformationCollection` | POST | `/marketing/informationCollection/updateInformationCollection` | InformationCollectionController.updateInformationCollection |
| `fakeDeleteInformationCollection` | POST | `/marketing/informationCollection/deleteInformationCollection` | InformationCollectionController.deleteInformationCollection |
| `fakeEnableInformation` | POST | `/marketing/informationCollection/enableInformationCollection` | InformationCollectionController.enableInformationCollection |
| `fakeDisableInformation` | POST | `/marketing/informationCollection/disableInformationCollection` | InformationCollectionController.disableInformationCollection |
| `fetchListBanner` | GET | `/common/banner/listBanner` | BannerController.listBanner |
| `fakeSaveBanner` | POST | `/common/banner/saveBanner` | BannerController.saveBanner |
| `fetchListVideo` | GET | `/common/video/listVideo` | VideoController.listVideo |
| `fetchVideoDetail` | GET | `/common/video/getVideoDetail` | VideoController.getVideoDetail |
| `fakeRemoveVideo` | POST | `/common/video/removeVideo` | VideoController.removePcVideo |
| `fakeSaveVideo` | POST | `/common/video/saveVideo` | VideoController.saveVideo |

## `omni-synth-frontend/admin/src/services/OrderServices.js`

| fn | method | endpoint | backend |
|---|---|---|---|
| `fetchSearchOrder` | GET | `/order/admin/searchOrder` | - |
| `fetchListMyOrder` | GET | `/order/admin/listMyOrder` | - |
| `fetchSearchToRechargeOrder` | GET | `/order/admin/searchToRechargeOrder` | - |
| `fetchSearchMyRechargeOrder` | GET | `/order/admin/searchMyRechargeOrder` | - |
| `fetchSearchToCheckOrder` | GET | `/order/admin/searchToCheckOrder` | - |
| `fetchSearchToCheckRecharge` | GET | `/order/admin/searchToCheckRecharge` | - |
| `fetchCheckUserInfo` | GET | `/user/admin/checkUserInfo` | AdminUserController.checkUserInfo |
| `fakeEnterOrder` | POST | `/order/admin/enterOrder` | - |
| `fetchOrderDetail` | GET | `/order/admin/getOrderDetail` | - |
| `fakeRechargeOrder` | POST | `/order/admin/rechargeOrder` | - |
| `fakeCheckOrder` | POST | `/order/admin/checkOrder` | - |
| `fakeCheckOrderRecharge` | POST | `/order/admin/checkOrderRecharge` | - |
| `fakeAdminOrderReverse` | POST | `/order/admin/adminOrderReserve` | - |
| `fakeEnterCouponCodeOrder` | POST | `/order/admin/enterCouponCodeOrder` | - |
| `fetchListOrderCollectGood` | GET | `/goods/listOrderCollectGoods` | - |
| `fetchReservePage` | GET | `/order/admin/reservePage` | - |
| `fetchUserOrderReserve` | GET | `/order/admin/listUserOrderReserve` | - |
| `fetchUserTransferOrderLog` | GET | `/order/admin/listUserTransferOrderLog` | - |
| `fetchCampusTransferRecord` | GET | `/order/admin/listUserTransferOrderLog` | - |
| `fakeExportCampusTransferRecord` | POST | `/order/admin/exportUserTransferOrderLog` | - |
| `fetchGetOrderReserveDetail` | GET | `/order/admin/getOrderReserveDetail` | - |
| `fakeRchargeMoney` | POST | `/order/admin/rechargeMoney` | AdminOrderController.rechargeMoney |
| `fakeSaveUserCoupon` | POST | `/order/admin/saveUserCoupon` | AdminOrderController.saveUserCoupon |
| `fakeEnterUserCouponCodeOrder` | POST | `/order/admin/enterUserCouponCodeOrder` | - |
| `fetchListRechargeRecord` | GET | `/order/admin/listRechargeRecord` | - |
| `fetchListCouponRecord` | GET | `/order/admin/listCouponRecord` | - |
| `fakeCheckRechargeMoney` | POST | `/order/admin/checkRechargeMoney` | AdminOrderController.checkRechargeMoney |
| `fakeCheckUserCoupon` | POST | `/order/admin/checkUserCoupon` | AdminOrderController.checkUserCoupon |
| `fakeCancelOrder` | POST | `/order/admin/cancelOrder` | - |
| `fakeAddPersonalAmount` | POST | `/order/admin/addPersonalAmount` | AdminOrderController.addPersonalAmount |
| `fetchListPersonalRecord` | GET | `/order/admin/listPersonalRecord` | - |
| `fakeCheckPersonalAmount` | POST | `/order/admin/checkPersonalAmount` | AdminOrderController.checkPersonalAmount |
| `fakeCancelReverse` | POST | `/order/admin/cancelReverse` | - |
| `fakeCheckUserOrderReserve` | POST | `/order/admin/checkUserOrderReserve` | - |
| `fetchPersonalReservePage` | GET | `/order/admin/personalReservePage` | - |
| `fakeFollowThirdOrder` | POST | `/order/admin/followThirdOrder` | - |
| `fetchThirdOrderDetail` | GET | `/order/admin/getThirdOrderDetail` | - |
| `fetchThirdOrderList` | GET | `/order/admin/searchThirdOrder` | - |
| `fakeSelfSyncDouyinOrder` | POST | `/douyin/webhook/selfSyncDouyinOrder` | DouyinWebhookController.selfSyncDouyinOrder |
| `fakeEditFollowRemark` | POST | `/order/admin/editFollowRemark` | - |
| `fakeVerifyThirdOrder` | POST | `/order/admin/verifyThirdOrder` | - |
| `fetchListCouponName` | GET | `/common/couponName/listCouponName` | CouponNameController.listCouponName |
| `fakeRefundBalanceAndCoupon` | POST | `/user/admin/refundBalanceAndCoupon` | AdminUserController.refundBalanceAndCoupon |
| `fakeExportUserOrder` | POST | `/order/admin/exportUserOrder` | - |
| `fakeExportUserOrderReserve` | POST | `/order/admin/exportUserOrderReserve` | - |
| `fakeExportThirdOrder` | POST | `/order/admin/exportThirdOrder` | - |
| `fakeExportMyOrder` | POST | `/order/admin/exportMyOrder` | - |
| `fakeExportRechargeRecord` | POST | `/order/admin/exportRechargeRecord` | - |
| `fakeExportCouponRecord` | POST | `/order/admin/exportCouponRecord` | - |
| `fetchSearchUserOrderRefund` | GET | `/order/admin/searchUserOrderRefund` | - |
| `fakeExportUserOrderRefund` | POST | `/order/admin/exportUserOrderRefund` | - |
| `fakeUserOrderRefund` | POST | `/order/admin/userOrderRefund` | - |
| `fetchCampusDetail` | GET | `/teach/campus/getCampusDetail` | CampusController.getCampusDetail |
| `fetchListCouponCode` | GET | `/common/couponCode/listCouponCode` | CouponCodeController.listCouponCode |
| `fakeExportUserRechargeRecord` | POST | `/user/admin/exportUserRechargeRecord` | - |
| `fetchListUserRefundBalanceAndCouponRecord` | GET | `/user/admin/listUserRefundBalanceAndCouponRecord` | AdminUserController.listUserRefundBalanceAndCouponRecord |
| `fakeCheckRefundBalanceAndCoupon` | POST | `/user/admin/checkRefundBalanceAndCoupon` | AdminUserController.checkRefundBalanceAndCoupon |
| `fakeCheckUserOrderRefund` | POST | `/order/admin/checkUserOrderRefund` | AdminOrderController.checkUserOrderRefund |
| `fetchUserRefundBalanceAndCouponRecordDetaion` | GET | `/user/admin/getUserRefundBalanceAndCouponRecordDetail` | AdminUserController.getUserRefundBalanceAndCouponRecordDetail |
| `fetchListUserRechargeStatistics` | GET | `/user/admin/listUserRechargeStatistics` | AdminUserController.listUserRechargeStatistics |
| `fakeExportUserRechargeStatistics` | POST | `/user/admin/exportUserRechargeStatistics` | - |
| `fakeUpdateVerifyTime` | POST | `/order/admin/updateVerifyTime` | - |
| `fakeInvalidCheckOrder` | POST | `/order/admin/invalidCheckOrder` | - |
| `fakeInvalidUserRecharge` | POST | `/order/admin/invalidUserRecharge` | - |
| `fakeUpdateRechargeReceiptNo` | POST | `/order/admin/updateRechargeReceiptNo` | AdminOrderController.updateRechargeReceiptNo |
| `fetchListProductOutboundDetail` | GET | `/order/admin/listProductOutboundDetail` | AdminStudioReportController.listProductOutboundDetail |
| `fakeExportProductOutboundDetail` | POST | `/order/admin/exportProductOutboundDetail` | AdminStudioReportController.exportProductOutboundDetail |
| `fetchListStudioProductRechargeConsumeDetail` | GET | `/order/admin/listStudioProductRechargeConsumeDetail` | AdminStudioReportController.listStudioProductRechargeConsumeDetail |
| `fetchListStudioProductRechargeConsumeSummary` | GET | `/order/admin/listStudioProductRechargeConsumeSummary` | AdminStudioReportController.listStudioProductRechargeConsumeSummary |
| `fetchListStudioCourseRechargeConsumeDetail` | GET | `/order/admin/listStudioCourseRechargeConsumeDetail` | AdminStudioReportController.listStudioCourseRechargeConsumeDetail |
| `fetchListStudioCourseRechargeConsumeSummary` | GET | `/order/admin/listStudioCourseRechargeConsumeSummary` | AdminStudioReportController.listStudioCourseRechargeConsumeSummary |
| `fakeExportStudioProductRechargeConsume` | POST | `/order/admin/exportStudioProductRechargeConsume` | AdminStudioReportController.exportStudioProductRechargeConsume |
| `fakeExportStudioCourseRechargeConsume` | POST | `/order/admin/exportStudioCourseRechargeConsume` | AdminStudioReportController.exportStudioCourseRechargeConsume |
| `fetchListStudioPerformance` | GET | `/order/admin/listStudioPerformance` | AdminStudioReportController.listStudioPerformance |
| `fetchListStudioPerformanceSummary` | GET | `/order/admin/listStudioPerformanceSummary` | AdminStudioReportController.listStudioPerformanceSummary |
| `fakeExportStudioPerformance` | POST | `/order/admin/exportStudioPerformance` | AdminStudioReportController.exportStudioPerformance |
| `fetchListOnlineOrderConsumeSummary` | POST | `/order/admin/listOnlineOrderConsumeSummary` | AdminStudioReportController.listOnlineOrderConsumeSummary |
| `fetchListOnlineOrderConsumeDetail` | POST | `/order/admin/listOnlineOrderConsumeDetail` | AdminStudioReportController.listOnlineOrderConsumeDetail |
| `fakeExportOnlineOrderConsume` | POST | `/order/admin/exportOnlineOrderConsume` | AdminStudioReportController.exportOnlineOrderConsume |
| `fetchListTeacherPerformance` | GET | `/order/admin/listTeacherPerformance` | AdminStudioReportController.listTeacherPerformance |
| `fetchListTeacherPerformanceSummary` | GET | `/order/admin/listTeacherPerformanceSummary` | AdminStudioReportController.listTeacherPerformanceSummary |
| `fakeExportTeacherPerformance` | POST | `/order/admin/exportTeacherPerformance` | AdminStudioReportController.exportTeacherPerformance |
| `fetchListGoodReviewDetail` | GET | `/order/admin/listGoodReviewDetail` | AdminStudioReportController.listGoodReviewDetail |
| `fakeExportGoodReviewDetail` | POST | `/order/admin/exportGoodReviewDetail` | AdminStudioReportController.exportGoodReviewDetail |
| `fetchListClassHoursDetail` | GET | `/order/admin/listClassHoursDetail` | AdminStudioReportController.listClassHoursDetail |
| `fakeExportClassHoursDetail` | POST | `/order/admin/exportClassHoursDetail` | AdminStudioReportController.exportClassHoursDetail |
| `fetchListCoursePerformanceDetail` | GET | `/order/admin/listCoursePerformanceDetail` | AdminStudioReportController.listCoursePerformanceDetail |
| `fakeExportCoursePerformanceDetail` | POST | `/order/admin/exportCoursePerformanceDetail` | AdminStudioReportController.exportCoursePerformanceDetail |
| `fetchListFulfillmentDataSummary` | GET | `/order/admin/listFulfillmentDataSummary` | AdminStudioReportController.listFulfillmentDataSummary |
| `fetchListFulfillmentDataDetail` | GET | `/order/admin/listFulfillmentDataDetail` | AdminStudioReportController.listFulfillmentDataDetail |
| `fetchListFulfillmentData` | GET | `/order/admin/listFulfillmentData` | AdminStudioReportController.listFulfillmentData |
| `fakeExportFulfillmentData` | POST | `/order/admin/exportFulfillmentData` | AdminStudioReportController.exportFulfillmentData |
| `fakeUpdateFulfillmentEventOperator` | POST | `/order/admin/updateFulfillmentEventOperator` | AdminStudioReportController.updateFulfillmentEventOperator |
| `fakeBatchSyncWorkEcFullFlow` | POST | `/sync/workec/batchFullFlow` | WorkEcSyncController.batchFullFlow |
| `fetchListOrderRemind` | POST | `/order/admin/listOrderRemind` | OrderRemindController.listOrderRemind |

## `omni-synth-frontend/admin/src/services/OverviewServices.js`

| fn | method | endpoint | backend |
|---|---|---|---|
| `fetchOverviewDashboard` | GET | `/overview/admin/dashboard` | AdminOverviewController.dashboard |
| `fetchOverviewPendingTodos` | GET | `/overview/admin/pendingTodos` | AdminOverviewController.pendingTodos |

## `omni-synth-frontend/admin/src/services/SettingServices.js`

| fn | method | endpoint | backend |
|---|---|---|---|
| `fetchAuthAccess` | GET | `/admin/access/saveAuthAccess` | - |
| `fetchAccessTree` | GET | `/admin/access/listAccess` | - |
| `fetchGetAccessTree` | GET | `/admin/access/getAccessTree` | - |
| `fakeAuthAccess` | POST | `/admin/access/saveAuthAccess` | - |
| `fetchListRole` | GET | `/admin/role/listRole` | - |
| `fakeAuthRole` | POST | `/admin/role/saveAuthRole` | - |
| `fakeRoleAccess` | POST | `/admin/access/saveRoleAccess` | - |
| `fetchListAdmin` | GET | `/admin/listAdmin` | - |
| `fetchRoleTree` | GET | `/admin/role/getRoleTree` | - |
| `fakeAuthAdmin` | POST | `/admin/saveAuthAdmin` | - |
| `fakeResetAdminPassword` | POST | `/auth/resetAdminPassword` | IndexController.resetAdminPassword |

## `omni-synth-frontend/admin/src/services/SystemServices.js`

| fn | method | endpoint | backend |
|---|---|---|---|
| `fetchListDepartment` | GET | `/department/listDepartment` | DepartmentController.listDepartment |
| `fakeUpdateDepartment` | POST | `/department/updateDepartment` | DepartmentController.updateDepartment |
| `fakeInsertDepartment` | POST | `/department/insertDepartment` | DepartmentController.insertDepartment |
| `fakeDeleteDepartment` | POST | `/department/deleteDepartment` | DepartmentController.deleteDepartment |
| `fetchSearchAdmin` | GET | `/auth/admin/searchAdmin` | AuthAdminController.searchAdmin |
| `fetchListAdminSimpleInfo` | GET | `/auth/admin/listAdminSimpleInfo` | AuthAdminController.listAdminSimpleInfo |
| `fetchRole` | GET | `/auth/role/listRole` | AuthRoleController.listRole |
| `fetchRoleDetail` | GET | `/auth/role/getRoleDetail` | AuthRoleController.getRoleDetail |
| `fakeDeleteRoleAdmin` | POST | `/auth/role/deleteRoleAdmin` | AuthRoleController.deleteRoleAdmin |
| `fetchImportAdminExcelTemplate` | GET | `/auth/admin/getImportAdminExcelTemplate` | - |
| `fetchExportAdmin` | POST | `/auth/admin/exportAdmin` | AuthAdminController.exportAdmin |
| `fakeSendSmsCodeBack` | POST | `/common/sms/sendSmsCodeBack` | - |
| `fakeInsertAuthRole` | POST | `/auth/role/insertAuthRole` | AuthRoleController.insertAuthRole |
| `fakeUpdateAuthRole` | POST | `/auth/role/updateAuthRole` | AuthRoleController.updateAuthRole |
| `fakeInsertAuthAdmin` | POST | `/auth/admin/insertAuthAdmin` | AuthAdminController.insertAuthAdmin |
| `fakeUpdateAuthAdmin` | POST | `/auth/admin/updateAuthAdmin` | AuthAdminController.updateAuthAdmin |
| `fakeDisableAdmin` | POST | `/auth/admin/disableAdmin` | AuthAdminController.disableAdmin |
| `fakeEnableAdmin` | POST | `/auth/admin/enableAdmin` | AuthAdminController.enableAdmin |
| `fetchAdminDetail` | GET | `/auth/admin/getAdminDetail` | AuthAdminController.getAdminDetail |
| `fetchListChatCode` | GET | `/organization/qywx/chatCode/listChatCode` | - |
| `fetchDeleteAuthRole` | POST | `/auth/role/deleteAuthRole` | AuthRoleController.deleteAuthRole |
| `fetchDeleteRoleAdmin` | POST | `/auth/role/deleteRoleAdmin` | AuthRoleController.deleteRoleAdmin |
| `fetchListMyCampus` | GET | `/teach/campus/listMyCampus` | CampusController.listMyCampus |
| `fetchListCampusScheduleDate` | GET | `/teach/scheduleConfig/listCampusScheduleDate` | TeacherScheduleConfigController.listCampusScheduleDate |
| `fetchCampusScheduleDateStat` | GET | `/teach/scheduleConfig/listCampusScheduleDateStat` | TeacherScheduleConfigController.listCampusScheduleDateStat |
| `fetchListAdminAction` | GET | `/common/adminAction/listAdminAction` | AdminActionController.listAdminAction |
| `fetchDeveloperParamConfigList` | GET | `/system/developerParamConfig/list` | DeveloperParamConfigController.list |
| `updateDeveloperParamConfig` | POST | `/system/developerParamConfig/update` | DeveloperParamConfigController.update |
| `updateDeveloperParamConfigStatus` | POST | `/system/developerParamConfig/updateStatus` | DeveloperParamConfigController.updateStatus |
| `testDeveloperWebhook` | POST | `/system/developerParamConfig/testWebhook` | DeveloperParamConfigController.testWebhook |
| `fetchDeveloperNotifyPlaceholders` | GET | `/system/developerParamConfig/notifyPlaceholders` | DeveloperParamConfigController.notifyPlaceholders |
| `sendNotification` | POST | `/system/notification/send` | NotificationController.send |
| `fetchNotificationList` | GET | `/system/notification/list` | NotificationController.list |
| `fetchMyNotificationList` | GET | `/system/notification/myList` | NotificationController.myList |
| `fetchNotificationUnreadCount` | GET | `/system/notification/unreadCount` | NotificationController.unreadCount |
| `markNotificationRead` | POST | `/system/notification/markRead` | NotificationController.markRead |
| `fetchNotificationRecipientList` | GET | `/system/notification/recipientList` | NotificationController.recipientList |

## `omni-synth-frontend/admin/src/services/UserServices.js`

| fn | method | endpoint | backend |
|---|---|---|---|
| `fetchOwnerAccess` | GET | `/admin/access/listOwnerAccess` | - |
| `fetchOtherAdminInfo` | GET | `/admin/getOtherAdminInfo` | - |
| `fakeChangePassword` | POST | `/admin/changePassword` | - |
| `fetchSearchUser` | GET | `/user/admin/searchUser` | AdminUserController.searchUser |
| `fakeExportCampusUser` | POST | `/user/admin/exportCampusUser` | - |
| `fakeEnableUser` | POST | `/user/admin/enableUser` | AdminUserController.enableUser |
| `fakeDisableUser` | POST | `/user/admin/disableUser` | AdminUserController.disableUser |
| `fakeBindAdmin` | POST | `/user/admin/bindAdmin` | AdminUserController.bindAdmin |
| `fetchListUserCoupon` | GET | `/user/admin/listUserCoupon` | AdminUserController.listUserCoupon |
| `fetchQueryUserCoupon` | GET | `/user/admin/queryUserCoupon` | AdminUserController.queryUserCoupon |
| `fetchUserRechargeRecord` | GET | `/user/admin/listUserRechargeRecord` | AdminUserController.listUserRechargeRecord |
| `fakeSaveUser` | POST | `/user/admin/saveUser` | AdminUserController.saveUser |
| `fakeUpdateUser` | POST | `/user/admin/updateUser` | AdminUserController.updateUser |
| `fetchGetUserDetail` | GET | `/user/admin/getUserDetail` | AdminUserController.getUserDetail |
| `fetchListUserMobileChangeLog` | GET | `/user/admin/listUserMobileChangeLog` | AdminUserController.listUserMobileChangeLog |

## `omni-synth-frontend/admin/src/services/WechatPageServices.js`

| fn | method | endpoint | backend |
|---|---|---|---|
| `fetchPageConfig` | GET | `/common/pageConfig/listPageConfig` | PageConfigController.listPageConfig |
| `fetchPageConfigDetail` | GET | `/common/pageConfig/getPageConfigDetail` | PageConfigController.getPageConfigDetail |
| `fetchList` | GET | `/user/list` | - |
| `fakeSavePageConfig` | POST | `/common/pageConfig/savePageConfig` | PageConfigController.savePageConfig |
