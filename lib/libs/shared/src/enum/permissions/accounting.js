"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AccountingTrialBalancePermission = exports.AccountingWorkTaskPermission = exports.AccountingDebtAssignmentPermission = exports.AccountingCostPostingPermission = exports.AccountingInventoryReconciliationPermission = exports.AccountingPurchaseInvoicePermission = exports.AccountingDebtSettlementPermission = exports.AccountingDebtLedgerPermission = exports.AccountingBankLedgerPermission = exports.AccountingCashLedgerPermission = exports.AccountingGeneralLedgerPermission = exports.AccountingAuditLogPermission = exports.AccountingFinanceDashboardPermission = exports.AccountingMoneySourcePermission = exports.AccountingApprovalPolicyPermission = exports.AccountingApprovalRequestPermission = exports.AccountingLedgerMaintenancePermission = exports.AccountingLedgerStatePermission = exports.AccountingOpeningBalancePermission = exports.AccountingAccountingSettingPermission = exports.AccountingPostingRulePermission = exports.AccountingChartOfAccountsPermission = exports.AccountingPeriodClosingPermission = exports.AccountingAccountingPeriodPermission = exports.AccountingReclassificationVoucherPermission = exports.AccountingPostingQueuePermission = exports.AccountingJournalEntryPermission = exports.AccountingJournalVoucherPermission = void 0;
var AccountingJournalVoucherPermission;
(function (AccountingJournalVoucherPermission) {
    AccountingJournalVoucherPermission["VIEW"] = "journal_voucher-view";
    AccountingJournalVoucherPermission["CREATE"] = "journal_voucher-create";
    AccountingJournalVoucherPermission["UPDATE"] = "journal_voucher-update";
    AccountingJournalVoucherPermission["DELETE"] = "journal_voucher-delete";
    AccountingJournalVoucherPermission["APPROVE"] = "journal_voucher-approve";
    AccountingJournalVoucherPermission["POST"] = "journal_voucher-post";
    AccountingJournalVoucherPermission["REVERSE"] = "journal_voucher-reverse";
})(AccountingJournalVoucherPermission || (exports.AccountingJournalVoucherPermission = AccountingJournalVoucherPermission = {}));
var AccountingJournalEntryPermission;
(function (AccountingJournalEntryPermission) {
    AccountingJournalEntryPermission["VIEW"] = "journal_entry-view";
})(AccountingJournalEntryPermission || (exports.AccountingJournalEntryPermission = AccountingJournalEntryPermission = {}));
var AccountingPostingQueuePermission;
(function (AccountingPostingQueuePermission) {
    AccountingPostingQueuePermission["VIEW"] = "posting_queue-view";
    AccountingPostingQueuePermission["RESOLVE"] = "posting_queue-resolve";
    AccountingPostingQueuePermission["VERIFY_SOURCE"] = "posting_queue-verify_source";
})(AccountingPostingQueuePermission || (exports.AccountingPostingQueuePermission = AccountingPostingQueuePermission = {}));
var AccountingReclassificationVoucherPermission;
(function (AccountingReclassificationVoucherPermission) {
    AccountingReclassificationVoucherPermission["VIEW"] = "reclassification_voucher-view";
    AccountingReclassificationVoucherPermission["CREATE"] = "reclassification_voucher-create";
    AccountingReclassificationVoucherPermission["APPROVE"] = "reclassification_voucher-approve";
})(AccountingReclassificationVoucherPermission || (exports.AccountingReclassificationVoucherPermission = AccountingReclassificationVoucherPermission = {}));
var AccountingAccountingPeriodPermission;
(function (AccountingAccountingPeriodPermission) {
    AccountingAccountingPeriodPermission["VIEW"] = "accounting_period-view";
    AccountingAccountingPeriodPermission["CREATE"] = "accounting_period-create";
    AccountingAccountingPeriodPermission["UPDATE"] = "accounting_period-update";
    AccountingAccountingPeriodPermission["LOCK"] = "accounting_period-lock";
    AccountingAccountingPeriodPermission["APPROVE_LOCK"] = "accounting_period-approve_lock";
    AccountingAccountingPeriodPermission["REQUEST_REOPEN"] = "accounting_period-request_reopen";
    AccountingAccountingPeriodPermission["APPROVE_REOPEN"] = "accounting_period-approve_reopen";
})(AccountingAccountingPeriodPermission || (exports.AccountingAccountingPeriodPermission = AccountingAccountingPeriodPermission = {}));
var AccountingPeriodClosingPermission;
(function (AccountingPeriodClosingPermission) {
    AccountingPeriodClosingPermission["VIEW"] = "period_closing-view";
    AccountingPeriodClosingPermission["RUN"] = "period_closing-run";
    AccountingPeriodClosingPermission["APPROVE"] = "period_closing-approve";
    AccountingPeriodClosingPermission["COMPLETE_STEP"] = "period_closing-complete_step";
})(AccountingPeriodClosingPermission || (exports.AccountingPeriodClosingPermission = AccountingPeriodClosingPermission = {}));
var AccountingChartOfAccountsPermission;
(function (AccountingChartOfAccountsPermission) {
    AccountingChartOfAccountsPermission["VIEW"] = "chart_of_accounts-view";
    AccountingChartOfAccountsPermission["CREATE"] = "chart_of_accounts-create";
    AccountingChartOfAccountsPermission["UPDATE"] = "chart_of_accounts-update";
    AccountingChartOfAccountsPermission["DELETE"] = "chart_of_accounts-delete";
})(AccountingChartOfAccountsPermission || (exports.AccountingChartOfAccountsPermission = AccountingChartOfAccountsPermission = {}));
var AccountingPostingRulePermission;
(function (AccountingPostingRulePermission) {
    AccountingPostingRulePermission["VIEW"] = "posting_rule-view";
    AccountingPostingRulePermission["UPDATE"] = "posting_rule-update";
    AccountingPostingRulePermission["CONFIRM"] = "posting_rule-confirm";
})(AccountingPostingRulePermission || (exports.AccountingPostingRulePermission = AccountingPostingRulePermission = {}));
var AccountingAccountingSettingPermission;
(function (AccountingAccountingSettingPermission) {
    AccountingAccountingSettingPermission["VIEW"] = "accounting_setting-view";
    AccountingAccountingSettingPermission["UPDATE"] = "accounting_setting-update";
})(AccountingAccountingSettingPermission || (exports.AccountingAccountingSettingPermission = AccountingAccountingSettingPermission = {}));
var AccountingOpeningBalancePermission;
(function (AccountingOpeningBalancePermission) {
    AccountingOpeningBalancePermission["VIEW"] = "opening_balance-view";
    AccountingOpeningBalancePermission["CREATE"] = "opening_balance-create";
    AccountingOpeningBalancePermission["UPDATE"] = "opening_balance-update";
    AccountingOpeningBalancePermission["DELETE"] = "opening_balance-delete";
    AccountingOpeningBalancePermission["APPROVE"] = "opening_balance-approve";
})(AccountingOpeningBalancePermission || (exports.AccountingOpeningBalancePermission = AccountingOpeningBalancePermission = {}));
var AccountingLedgerStatePermission;
(function (AccountingLedgerStatePermission) {
    AccountingLedgerStatePermission["VIEW"] = "ledger_state-view";
    AccountingLedgerStatePermission["UPDATE"] = "ledger_state-update";
    AccountingLedgerStatePermission["APPROVE_OFFICIAL"] = "ledger_state-approve_official";
})(AccountingLedgerStatePermission || (exports.AccountingLedgerStatePermission = AccountingLedgerStatePermission = {}));
var AccountingLedgerMaintenancePermission;
(function (AccountingLedgerMaintenancePermission) {
    AccountingLedgerMaintenancePermission["RECALCULATE_BALANCE"] = "ledger_maintenance-recalculate_balance";
    AccountingLedgerMaintenancePermission["REBUILD_TRIAL"] = "ledger_maintenance-rebuild_trial";
})(AccountingLedgerMaintenancePermission || (exports.AccountingLedgerMaintenancePermission = AccountingLedgerMaintenancePermission = {}));
var AccountingApprovalRequestPermission;
(function (AccountingApprovalRequestPermission) {
    AccountingApprovalRequestPermission["VIEW"] = "approval_request-view";
})(AccountingApprovalRequestPermission || (exports.AccountingApprovalRequestPermission = AccountingApprovalRequestPermission = {}));
var AccountingApprovalPolicyPermission;
(function (AccountingApprovalPolicyPermission) {
    AccountingApprovalPolicyPermission["VIEW"] = "approval_policy-view";
    AccountingApprovalPolicyPermission["UPDATE"] = "approval_policy-update";
    AccountingApprovalPolicyPermission["APPROVE"] = "approval_policy-approve";
})(AccountingApprovalPolicyPermission || (exports.AccountingApprovalPolicyPermission = AccountingApprovalPolicyPermission = {}));
var AccountingMoneySourcePermission;
(function (AccountingMoneySourcePermission) {
    AccountingMoneySourcePermission["VIEW"] = "money_source-view";
    AccountingMoneySourcePermission["CREATE"] = "money_source-create";
    AccountingMoneySourcePermission["UPDATE"] = "money_source-update";
})(AccountingMoneySourcePermission || (exports.AccountingMoneySourcePermission = AccountingMoneySourcePermission = {}));
var AccountingFinanceDashboardPermission;
(function (AccountingFinanceDashboardPermission) {
    AccountingFinanceDashboardPermission["VIEW"] = "finance_dashboard-view";
})(AccountingFinanceDashboardPermission || (exports.AccountingFinanceDashboardPermission = AccountingFinanceDashboardPermission = {}));
var AccountingAuditLogPermission;
(function (AccountingAuditLogPermission) {
    AccountingAuditLogPermission["VIEW"] = "audit_log-view";
})(AccountingAuditLogPermission || (exports.AccountingAuditLogPermission = AccountingAuditLogPermission = {}));
var AccountingGeneralLedgerPermission;
(function (AccountingGeneralLedgerPermission) {
    AccountingGeneralLedgerPermission["VIEW"] = "general_ledger-view";
    AccountingGeneralLedgerPermission["EXPORT"] = "general_ledger-export";
})(AccountingGeneralLedgerPermission || (exports.AccountingGeneralLedgerPermission = AccountingGeneralLedgerPermission = {}));
var AccountingCashLedgerPermission;
(function (AccountingCashLedgerPermission) {
    AccountingCashLedgerPermission["VIEW"] = "cash_ledger-view";
    AccountingCashLedgerPermission["EXPORT"] = "cash_ledger-export";
})(AccountingCashLedgerPermission || (exports.AccountingCashLedgerPermission = AccountingCashLedgerPermission = {}));
var AccountingBankLedgerPermission;
(function (AccountingBankLedgerPermission) {
    AccountingBankLedgerPermission["VIEW"] = "bank_ledger-view";
    AccountingBankLedgerPermission["EXPORT"] = "bank_ledger-export";
})(AccountingBankLedgerPermission || (exports.AccountingBankLedgerPermission = AccountingBankLedgerPermission = {}));
var AccountingDebtLedgerPermission;
(function (AccountingDebtLedgerPermission) {
    AccountingDebtLedgerPermission["VIEW"] = "debt_ledger-view";
    AccountingDebtLedgerPermission["EXPORT"] = "debt_ledger-export";
})(AccountingDebtLedgerPermission || (exports.AccountingDebtLedgerPermission = AccountingDebtLedgerPermission = {}));
var AccountingDebtSettlementPermission;
(function (AccountingDebtSettlementPermission) {
    AccountingDebtSettlementPermission["VIEW"] = "debt_settlement-view";
    AccountingDebtSettlementPermission["CREATE"] = "debt_settlement-create";
    AccountingDebtSettlementPermission["UPDATE"] = "debt_settlement-update";
    AccountingDebtSettlementPermission["DELETE"] = "debt_settlement-delete";
    AccountingDebtSettlementPermission["APPROVE"] = "debt_settlement-approve";
    AccountingDebtSettlementPermission["REVERSE"] = "debt_settlement-reverse";
})(AccountingDebtSettlementPermission || (exports.AccountingDebtSettlementPermission = AccountingDebtSettlementPermission = {}));
var AccountingPurchaseInvoicePermission;
(function (AccountingPurchaseInvoicePermission) {
    AccountingPurchaseInvoicePermission["VIEW"] = "purchase_invoice-view";
    AccountingPurchaseInvoicePermission["CREATE"] = "purchase_invoice-create";
    AccountingPurchaseInvoicePermission["UPDATE"] = "purchase_invoice-update";
    AccountingPurchaseInvoicePermission["DELETE"] = "purchase_invoice-delete";
    AccountingPurchaseInvoicePermission["APPROVE"] = "purchase_invoice-approve";
    AccountingPurchaseInvoicePermission["REVERSE"] = "purchase_invoice-reverse";
    AccountingPurchaseInvoicePermission["CONFIRM_ADJUSTMENT"] = "purchase_invoice-confirm_adjustment";
})(AccountingPurchaseInvoicePermission || (exports.AccountingPurchaseInvoicePermission = AccountingPurchaseInvoicePermission = {}));
var AccountingInventoryReconciliationPermission;
(function (AccountingInventoryReconciliationPermission) {
    AccountingInventoryReconciliationPermission["VIEW"] = "inventory_reconciliation-view";
})(AccountingInventoryReconciliationPermission || (exports.AccountingInventoryReconciliationPermission = AccountingInventoryReconciliationPermission = {}));
var AccountingCostPostingPermission;
(function (AccountingCostPostingPermission) {
    AccountingCostPostingPermission["VIEW"] = "cost_posting-view";
    AccountingCostPostingPermission["RESOLVE_ISSUE"] = "cost_posting-resolve_issue";
})(AccountingCostPostingPermission || (exports.AccountingCostPostingPermission = AccountingCostPostingPermission = {}));
var AccountingDebtAssignmentPermission;
(function (AccountingDebtAssignmentPermission) {
    AccountingDebtAssignmentPermission["VIEW"] = "debt_assignment-view";
    AccountingDebtAssignmentPermission["UPDATE"] = "debt_assignment-update";
})(AccountingDebtAssignmentPermission || (exports.AccountingDebtAssignmentPermission = AccountingDebtAssignmentPermission = {}));
var AccountingWorkTaskPermission;
(function (AccountingWorkTaskPermission) {
    AccountingWorkTaskPermission["VIEW"] = "finance_task-view";
    AccountingWorkTaskPermission["CREATE"] = "finance_task-create";
    AccountingWorkTaskPermission["ASSIGN"] = "finance_task-assign";
    AccountingWorkTaskPermission["UPDATE"] = "finance_task-update";
    AccountingWorkTaskPermission["DELETE"] = "finance_task-delete";
})(AccountingWorkTaskPermission || (exports.AccountingWorkTaskPermission = AccountingWorkTaskPermission = {}));
var AccountingTrialBalancePermission;
(function (AccountingTrialBalancePermission) {
    AccountingTrialBalancePermission["VIEW"] = "trial_balance-view";
})(AccountingTrialBalancePermission || (exports.AccountingTrialBalancePermission = AccountingTrialBalancePermission = {}));
//# sourceMappingURL=accounting.js.map