"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CostPermission = exports.DataImportPermission = exports.StockDestroyPermission = exports.StockAdjustmentPermission = exports.StocktakePermission = exports.StockTransferPermission = exports.GoodsReceiptPermission = void 0;
var GoodsReceiptPermission;
(function (GoodsReceiptPermission) {
    GoodsReceiptPermission["VIEW"] = "goods_receipt-view";
    GoodsReceiptPermission["CREATE"] = "goods_receipt-create";
    GoodsReceiptPermission["UPDATE"] = "goods_receipt-update";
    GoodsReceiptPermission["DELETE"] = "goods_receipt-delete";
    GoodsReceiptPermission["CONFIRM"] = "goods_receipt-confirm";
    GoodsReceiptPermission["POST"] = "goods_receipt-post";
    GoodsReceiptPermission["CANCEL"] = "goods_receipt-cancel";
    GoodsReceiptPermission["UPDATE_CHARGE"] = "goods_receipt-update_charge";
})(GoodsReceiptPermission || (exports.GoodsReceiptPermission = GoodsReceiptPermission = {}));
var StockTransferPermission;
(function (StockTransferPermission) {
    StockTransferPermission["VIEW"] = "stock_transfer-view";
    StockTransferPermission["CREATE"] = "stock_transfer-create";
    StockTransferPermission["UPDATE"] = "stock_transfer-update";
    StockTransferPermission["DELETE"] = "stock_transfer-delete";
    StockTransferPermission["CONFIRM"] = "stock_transfer-confirm";
    StockTransferPermission["POST"] = "stock_transfer-post";
    StockTransferPermission["CANCEL"] = "stock_transfer-cancel";
})(StockTransferPermission || (exports.StockTransferPermission = StockTransferPermission = {}));
var StocktakePermission;
(function (StocktakePermission) {
    StocktakePermission["VIEW"] = "stocktake-view";
    StocktakePermission["CREATE"] = "stocktake-create";
    StocktakePermission["UPDATE"] = "stocktake-update";
    StocktakePermission["DELETE"] = "stocktake-delete";
    StocktakePermission["POST"] = "stocktake-post";
})(StocktakePermission || (exports.StocktakePermission = StocktakePermission = {}));
var StockAdjustmentPermission;
(function (StockAdjustmentPermission) {
    StockAdjustmentPermission["VIEW"] = "stock_adjustment-view";
    StockAdjustmentPermission["CREATE"] = "stock_adjustment-create";
    StockAdjustmentPermission["SUBMIT"] = "stock_adjustment-submit";
    StockAdjustmentPermission["APPROVE"] = "stock_adjustment-approve";
    StockAdjustmentPermission["POST"] = "stock_adjustment-post";
    StockAdjustmentPermission["CANCEL"] = "stock_adjustment-cancel";
})(StockAdjustmentPermission || (exports.StockAdjustmentPermission = StockAdjustmentPermission = {}));
var StockDestroyPermission;
(function (StockDestroyPermission) {
    StockDestroyPermission["VIEW"] = "stock_destroy-view";
    StockDestroyPermission["CREATE"] = "stock_destroy-create";
    StockDestroyPermission["UPDATE"] = "stock_destroy-update";
    StockDestroyPermission["DELETE"] = "stock_destroy-delete";
    StockDestroyPermission["SUBMIT"] = "stock_destroy-submit";
    StockDestroyPermission["APPROVE"] = "stock_destroy-approve";
    StockDestroyPermission["POST"] = "stock_destroy-post";
    StockDestroyPermission["CANCEL"] = "stock_destroy-cancel";
})(StockDestroyPermission || (exports.StockDestroyPermission = StockDestroyPermission = {}));
var DataImportPermission;
(function (DataImportPermission) {
    DataImportPermission["VIEW"] = "data_import-view";
    DataImportPermission["UPLOAD"] = "data_import-upload";
    DataImportPermission["APPLY"] = "data_import-apply";
})(DataImportPermission || (exports.DataImportPermission = DataImportPermission = {}));
var CostPermission;
(function (CostPermission) {
    CostPermission["VIEW"] = "cost-view";
})(CostPermission || (exports.CostPermission = CostPermission = {}));
//# sourceMappingURL=warehouse-document.js.map