"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.FollowUpPermission = exports.DebtTermPermission = exports.DebtPermission = exports.CashBookCategoryPaymentPermission = exports.CashBookCategoryReceiptPermission = exports.CashBookPaymentPermission = exports.CounterPermission = exports.CashBookReceiptPermission = void 0;
var CashBookReceiptPermission;
(function (CashBookReceiptPermission) {
    CashBookReceiptPermission["VIEW"] = "cash_book_receipt-view";
    CashBookReceiptPermission["CREATE"] = "cash_book_receipt-create";
    CashBookReceiptPermission["UPDATE"] = "cash_book_receipt-update";
    CashBookReceiptPermission["DELETE"] = "cash_book_receipt-delete";
    CashBookReceiptPermission["APPROVE"] = "cash_book_receipt-approve";
    CashBookReceiptPermission["CONFIRM_CASH"] = "cash_book_receipt-confirm_cash";
    CashBookReceiptPermission["REVERSE"] = "cash_book_receipt-reverse";
})(CashBookReceiptPermission || (exports.CashBookReceiptPermission = CashBookReceiptPermission = {}));
var CounterPermission;
(function (CounterPermission) {
    CounterPermission["CASHIER"] = "pos_session_cashier-view";
})(CounterPermission || (exports.CounterPermission = CounterPermission = {}));
var CashBookPaymentPermission;
(function (CashBookPaymentPermission) {
    CashBookPaymentPermission["VIEW"] = "cash_book_payment-view";
    CashBookPaymentPermission["CREATE"] = "cash_book_payment-create";
    CashBookPaymentPermission["UPDATE"] = "cash_book_payment-update";
    CashBookPaymentPermission["DELETE"] = "cash_book_payment-delete";
    CashBookPaymentPermission["APPROVE"] = "cash_book_payment-approve";
    CashBookPaymentPermission["CONFIRM_CASH"] = "cash_book_payment-confirm_cash";
    CashBookPaymentPermission["REVERSE"] = "cash_book_payment-reverse";
})(CashBookPaymentPermission || (exports.CashBookPaymentPermission = CashBookPaymentPermission = {}));
var CashBookCategoryReceiptPermission;
(function (CashBookCategoryReceiptPermission) {
    CashBookCategoryReceiptPermission["VIEW"] = "cash_book_category_receipt-view";
    CashBookCategoryReceiptPermission["CREATE"] = "cash_book_category_receipt-create";
    CashBookCategoryReceiptPermission["UPDATE"] = "cash_book_category_receipt-update";
    CashBookCategoryReceiptPermission["DELETE"] = "cash_book_category_receipt-delete";
})(CashBookCategoryReceiptPermission || (exports.CashBookCategoryReceiptPermission = CashBookCategoryReceiptPermission = {}));
var CashBookCategoryPaymentPermission;
(function (CashBookCategoryPaymentPermission) {
    CashBookCategoryPaymentPermission["VIEW"] = "cash_book_category_payment-view";
    CashBookCategoryPaymentPermission["CREATE"] = "cash_book_category_payment-create";
    CashBookCategoryPaymentPermission["UPDATE"] = "cash_book_category_payment-update";
    CashBookCategoryPaymentPermission["DELETE"] = "cash_book_category_payment-delete";
})(CashBookCategoryPaymentPermission || (exports.CashBookCategoryPaymentPermission = CashBookCategoryPaymentPermission = {}));
var DebtPermission;
(function (DebtPermission) {
    DebtPermission["VIEW"] = "debt-view";
    DebtPermission["CREATE"] = "debt-create";
    DebtPermission["UPDATE"] = "debt-update";
    DebtPermission["DELETE"] = "debt-delete";
})(DebtPermission || (exports.DebtPermission = DebtPermission = {}));
var DebtTermPermission;
(function (DebtTermPermission) {
    DebtTermPermission["VIEW"] = "debt_term-view";
    DebtTermPermission["CREATE"] = "debt_term-create";
    DebtTermPermission["UPDATE"] = "debt_term-update";
    DebtTermPermission["DELETE"] = "debt_term-delete";
})(DebtTermPermission || (exports.DebtTermPermission = DebtTermPermission = {}));
var FollowUpPermission;
(function (FollowUpPermission) {
    FollowUpPermission["VIEW"] = "follow_up-view";
    FollowUpPermission["CREATE"] = "follow_up-create";
    FollowUpPermission["UPDATE"] = "follow_up-update";
    FollowUpPermission["DELETE"] = "follow_up-delete";
})(FollowUpPermission || (exports.FollowUpPermission = FollowUpPermission = {}));
//# sourceMappingURL=cash-book-and-debt.js.map