"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PointAdjustmentPermission = exports.CustomerLevelPermission = exports.LoyaltyPermission = void 0;
var LoyaltyPermission;
(function (LoyaltyPermission) {
    LoyaltyPermission["VIEW"] = "loyalty-view";
    LoyaltyPermission["CREATE"] = "loyalty-create";
    LoyaltyPermission["UPDATE"] = "loyalty-update";
    LoyaltyPermission["DELETE"] = "loyalty-delete";
})(LoyaltyPermission || (exports.LoyaltyPermission = LoyaltyPermission = {}));
var CustomerLevelPermission;
(function (CustomerLevelPermission) {
    CustomerLevelPermission["VIEW"] = "customer_level-view";
})(CustomerLevelPermission || (exports.CustomerLevelPermission = CustomerLevelPermission = {}));
var PointAdjustmentPermission;
(function (PointAdjustmentPermission) {
    PointAdjustmentPermission["REQUEST"] = "customer_level-update";
    PointAdjustmentPermission["APPROVE"] = "point_adjustment-approve";
})(PointAdjustmentPermission || (exports.PointAdjustmentPermission = PointAdjustmentPermission = {}));
//# sourceMappingURL=loyalty.js.map