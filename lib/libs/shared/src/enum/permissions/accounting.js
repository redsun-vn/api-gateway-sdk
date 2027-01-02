"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AccountingLedgerExportPermission = exports.AccountingBudgetPermission = exports.AccountingAllocationRunPermission = exports.AccountingManagementReportPermission = exports.AccountingFinancialStatementPermission = exports.AccountingTrialBalancePermission = exports.AccountingPrepaidExpensePermission = exports.AccountingDepreciationRunPermission = exports.AccountingFixedAssetPermission = exports.AccountingAssetCategoryPermission = exports.AccountingDepartmentCostMappingPermission = exports.AccountingPayrollPostingPermission = exports.AccountingWorkTaskPermission = exports.AccountingCreditLimitPermission = exports.AccountingDebtAssignmentPermission = exports.AccountingCostExportPermission = exports.AccountingCostStatementPermission = exports.AccountingCostPermission = exports.AccountingCostPostingPermission = exports.AccountingInventoryReconciliationPermission = exports.AccountingTaxSettingPermission = exports.AccountingTaxDeclarationPermission = exports.AccountingLodgingNightClosePermission = exports.AccountingSalesRevenuePermission = exports.AccountingSalesInvoicePermission = exports.AccountingPurchaseInvoicePermission = exports.AccountingFundTransferPermission = exports.AccountingDebtSettlementPermission = exports.AccountingDebtLedgerPermission = exports.AccountingBankLedgerPermission = exports.AccountingCashLedgerPermission = exports.AccountingGeneralLedgerPermission = exports.AccountingAuditLogPermission = exports.AccountingFinanceDashboardPermission = exports.AccountingMoneySourcePermission = exports.AccountingApprovalDelegationPermission = exports.AccountingApprovalPolicyPermission = exports.AccountingApprovalRequestPermission = exports.AccountingLedgerMaintenancePermission = exports.AccountingLedgerStatePermission = exports.AccountingOpeningBalancePermission = exports.AccountingAccountingSettingPermission = exports.AccountingPostingRulePermission = exports.AccountingChartOfAccountsPermission = exports.AccountingPeriodClosingPermission = exports.AccountingAccountingPeriodPermission = exports.AccountingReclassificationVoucherPermission = exports.AccountingPostingQueuePermission = exports.AccountingJournalEntryPermission = exports.AccountingJournalVoucherPermission = void 0;
exports.AccountingBankStatementPermission = void 0;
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
var AccountingApprovalDelegationPermission;
(function (AccountingApprovalDelegationPermission) {
    AccountingApprovalDelegationPermission["VIEW"] = "approval_delegation-view";
    AccountingApprovalDelegationPermission["CREATE"] = "approval_delegation-create";
    AccountingApprovalDelegationPermission["APPROVE"] = "approval_delegation-approve";
    AccountingApprovalDelegationPermission["REVOKE"] = "approval_delegation-revoke";
})(AccountingApprovalDelegationPermission || (exports.AccountingApprovalDelegationPermission = AccountingApprovalDelegationPermission = {}));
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
var AccountingFundTransferPermission;
(function (AccountingFundTransferPermission) {
    AccountingFundTransferPermission["VIEW"] = "fund_transfer-view";
    AccountingFundTransferPermission["CREATE"] = "fund_transfer-create";
    AccountingFundTransferPermission["UPDATE"] = "fund_transfer-update";
    AccountingFundTransferPermission["DELETE"] = "fund_transfer-delete";
    AccountingFundTransferPermission["APPROVE"] = "fund_transfer-approve";
    AccountingFundTransferPermission["CONFIRM_RECEIPT"] = "fund_transfer-confirm_receipt";
    AccountingFundTransferPermission["REVERSE"] = "fund_transfer-reverse";
})(AccountingFundTransferPermission || (exports.AccountingFundTransferPermission = AccountingFundTransferPermission = {}));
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
var AccountingSalesInvoicePermission;
(function (AccountingSalesInvoicePermission) {
    AccountingSalesInvoicePermission["VIEW"] = "sales_invoice-view";
    AccountingSalesInvoicePermission["CREATE"] = "sales_invoice-create";
    AccountingSalesInvoicePermission["UPDATE"] = "sales_invoice-update";
    AccountingSalesInvoicePermission["DELETE"] = "sales_invoice-delete";
})(AccountingSalesInvoicePermission || (exports.AccountingSalesInvoicePermission = AccountingSalesInvoicePermission = {}));
var AccountingSalesRevenuePermission;
(function (AccountingSalesRevenuePermission) {
    AccountingSalesRevenuePermission["VIEW"] = "sales_revenue-view";
})(AccountingSalesRevenuePermission || (exports.AccountingSalesRevenuePermission = AccountingSalesRevenuePermission = {}));
var AccountingLodgingNightClosePermission;
(function (AccountingLodgingNightClosePermission) {
    AccountingLodgingNightClosePermission["RUN"] = "lodging_night_close-run";
})(AccountingLodgingNightClosePermission || (exports.AccountingLodgingNightClosePermission = AccountingLodgingNightClosePermission = {}));
var AccountingTaxDeclarationPermission;
(function (AccountingTaxDeclarationPermission) {
    AccountingTaxDeclarationPermission["VIEW"] = "tax_declaration-view";
    AccountingTaxDeclarationPermission["CREATE"] = "tax_declaration-create";
    AccountingTaxDeclarationPermission["APPROVE"] = "tax_declaration-approve";
    AccountingTaxDeclarationPermission["REVERSE"] = "tax_declaration-reverse";
    AccountingTaxDeclarationPermission["EXPORT"] = "tax_declaration-export";
})(AccountingTaxDeclarationPermission || (exports.AccountingTaxDeclarationPermission = AccountingTaxDeclarationPermission = {}));
var AccountingTaxSettingPermission;
(function (AccountingTaxSettingPermission) {
    AccountingTaxSettingPermission["VIEW"] = "tax_setting-view";
    AccountingTaxSettingPermission["UPDATE"] = "tax_setting-update";
})(AccountingTaxSettingPermission || (exports.AccountingTaxSettingPermission = AccountingTaxSettingPermission = {}));
var AccountingInventoryReconciliationPermission;
(function (AccountingInventoryReconciliationPermission) {
    AccountingInventoryReconciliationPermission["VIEW"] = "inventory_reconciliation-view";
})(AccountingInventoryReconciliationPermission || (exports.AccountingInventoryReconciliationPermission = AccountingInventoryReconciliationPermission = {}));
var AccountingCostPostingPermission;
(function (AccountingCostPostingPermission) {
    AccountingCostPostingPermission["VIEW"] = "cost_posting-view";
    AccountingCostPostingPermission["RESOLVE_ISSUE"] = "cost_posting-resolve_issue";
})(AccountingCostPostingPermission || (exports.AccountingCostPostingPermission = AccountingCostPostingPermission = {}));
var AccountingCostPermission;
(function (AccountingCostPermission) {
    AccountingCostPermission["VIEW"] = "cost-view";
})(AccountingCostPermission || (exports.AccountingCostPermission = AccountingCostPermission = {}));
var AccountingCostStatementPermission;
(function (AccountingCostStatementPermission) {
    AccountingCostStatementPermission["BUILD"] = "cost_statement-build";
    AccountingCostStatementPermission["APPROVE"] = "cost_statement-approve";
})(AccountingCostStatementPermission || (exports.AccountingCostStatementPermission = AccountingCostStatementPermission = {}));
var AccountingCostExportPermission;
(function (AccountingCostExportPermission) {
    AccountingCostExportPermission["CREATE"] = "cost_export-create";
    AccountingCostExportPermission["DOWNLOAD"] = "cost_export-download";
})(AccountingCostExportPermission || (exports.AccountingCostExportPermission = AccountingCostExportPermission = {}));
var AccountingDebtAssignmentPermission;
(function (AccountingDebtAssignmentPermission) {
    AccountingDebtAssignmentPermission["VIEW"] = "debt_assignment-view";
    AccountingDebtAssignmentPermission["UPDATE"] = "debt_assignment-update";
})(AccountingDebtAssignmentPermission || (exports.AccountingDebtAssignmentPermission = AccountingDebtAssignmentPermission = {}));
var AccountingCreditLimitPermission;
(function (AccountingCreditLimitPermission) {
    AccountingCreditLimitPermission["VIEW"] = "credit_limit-view";
    AccountingCreditLimitPermission["UPDATE"] = "credit_limit-update";
    AccountingCreditLimitPermission["APPROVE"] = "credit_limit-approve";
    AccountingCreditLimitPermission["OVERRIDE"] = "credit_limit-override";
})(AccountingCreditLimitPermission || (exports.AccountingCreditLimitPermission = AccountingCreditLimitPermission = {}));
var AccountingWorkTaskPermission;
(function (AccountingWorkTaskPermission) {
    AccountingWorkTaskPermission["VIEW"] = "finance_task-view";
    AccountingWorkTaskPermission["CREATE"] = "finance_task-create";
    AccountingWorkTaskPermission["ASSIGN"] = "finance_task-assign";
    AccountingWorkTaskPermission["UPDATE"] = "finance_task-update";
    AccountingWorkTaskPermission["DELETE"] = "finance_task-delete";
})(AccountingWorkTaskPermission || (exports.AccountingWorkTaskPermission = AccountingWorkTaskPermission = {}));
var AccountingPayrollPostingPermission;
(function (AccountingPayrollPostingPermission) {
    AccountingPayrollPostingPermission["VIEW"] = "payroll_posting-view";
})(AccountingPayrollPostingPermission || (exports.AccountingPayrollPostingPermission = AccountingPayrollPostingPermission = {}));
var AccountingDepartmentCostMappingPermission;
(function (AccountingDepartmentCostMappingPermission) {
    AccountingDepartmentCostMappingPermission["VIEW"] = "department_cost_mapping-view";
    AccountingDepartmentCostMappingPermission["UPDATE"] = "department_cost_mapping-update";
})(AccountingDepartmentCostMappingPermission || (exports.AccountingDepartmentCostMappingPermission = AccountingDepartmentCostMappingPermission = {}));
var AccountingAssetCategoryPermission;
(function (AccountingAssetCategoryPermission) {
    AccountingAssetCategoryPermission["VIEW"] = "asset_category-view";
    AccountingAssetCategoryPermission["CREATE"] = "asset_category-create";
    AccountingAssetCategoryPermission["UPDATE"] = "asset_category-update";
    AccountingAssetCategoryPermission["DELETE"] = "asset_category-delete";
})(AccountingAssetCategoryPermission || (exports.AccountingAssetCategoryPermission = AccountingAssetCategoryPermission = {}));
var AccountingFixedAssetPermission;
(function (AccountingFixedAssetPermission) {
    AccountingFixedAssetPermission["VIEW"] = "fixed_asset-view";
    AccountingFixedAssetPermission["CREATE"] = "fixed_asset-create";
    AccountingFixedAssetPermission["UPDATE"] = "fixed_asset-update";
    AccountingFixedAssetPermission["DELETE"] = "fixed_asset-delete";
    AccountingFixedAssetPermission["APPROVE"] = "fixed_asset-approve";
    AccountingFixedAssetPermission["REVERSE"] = "fixed_asset-reverse";
    AccountingFixedAssetPermission["TRANSFER"] = "fixed_asset-transfer";
    AccountingFixedAssetPermission["DISPOSE"] = "fixed_asset-dispose";
    AccountingFixedAssetPermission["EXPORT"] = "fixed_asset-export";
})(AccountingFixedAssetPermission || (exports.AccountingFixedAssetPermission = AccountingFixedAssetPermission = {}));
var AccountingDepreciationRunPermission;
(function (AccountingDepreciationRunPermission) {
    AccountingDepreciationRunPermission["VIEW"] = "depreciation_run-view";
    AccountingDepreciationRunPermission["CREATE"] = "depreciation_run-create";
    AccountingDepreciationRunPermission["APPROVE"] = "depreciation_run-approve";
    AccountingDepreciationRunPermission["REVERSE"] = "depreciation_run-reverse";
})(AccountingDepreciationRunPermission || (exports.AccountingDepreciationRunPermission = AccountingDepreciationRunPermission = {}));
var AccountingPrepaidExpensePermission;
(function (AccountingPrepaidExpensePermission) {
    AccountingPrepaidExpensePermission["VIEW"] = "prepaid_expense-view";
    AccountingPrepaidExpensePermission["CREATE"] = "prepaid_expense-create";
    AccountingPrepaidExpensePermission["UPDATE"] = "prepaid_expense-update";
    AccountingPrepaidExpensePermission["DELETE"] = "prepaid_expense-delete";
    AccountingPrepaidExpensePermission["APPROVE"] = "prepaid_expense-approve";
    AccountingPrepaidExpensePermission["ALLOCATE"] = "prepaid_expense-allocate";
    AccountingPrepaidExpensePermission["REVERSE"] = "prepaid_expense-reverse";
})(AccountingPrepaidExpensePermission || (exports.AccountingPrepaidExpensePermission = AccountingPrepaidExpensePermission = {}));
var AccountingTrialBalancePermission;
(function (AccountingTrialBalancePermission) {
    AccountingTrialBalancePermission["VIEW"] = "trial_balance-view";
})(AccountingTrialBalancePermission || (exports.AccountingTrialBalancePermission = AccountingTrialBalancePermission = {}));
var AccountingFinancialStatementPermission;
(function (AccountingFinancialStatementPermission) {
    AccountingFinancialStatementPermission["VIEW"] = "financial_statement-view";
    AccountingFinancialStatementPermission["CREATE"] = "financial_statement-create";
    AccountingFinancialStatementPermission["APPROVE"] = "financial_statement-approve";
    AccountingFinancialStatementPermission["EXPORT"] = "financial_statement-export";
})(AccountingFinancialStatementPermission || (exports.AccountingFinancialStatementPermission = AccountingFinancialStatementPermission = {}));
var AccountingManagementReportPermission;
(function (AccountingManagementReportPermission) {
    AccountingManagementReportPermission["VIEW"] = "management_report-view";
})(AccountingManagementReportPermission || (exports.AccountingManagementReportPermission = AccountingManagementReportPermission = {}));
var AccountingAllocationRunPermission;
(function (AccountingAllocationRunPermission) {
    AccountingAllocationRunPermission["REVERSE"] = "allocation_run-reverse";
})(AccountingAllocationRunPermission || (exports.AccountingAllocationRunPermission = AccountingAllocationRunPermission = {}));
var AccountingBudgetPermission;
(function (AccountingBudgetPermission) {
    AccountingBudgetPermission["VIEW"] = "budget-view";
    AccountingBudgetPermission["CREATE"] = "budget-create";
    AccountingBudgetPermission["UPDATE"] = "budget-update";
    AccountingBudgetPermission["DELETE"] = "budget-delete";
    AccountingBudgetPermission["APPROVE"] = "budget-approve";
})(AccountingBudgetPermission || (exports.AccountingBudgetPermission = AccountingBudgetPermission = {}));
var AccountingLedgerExportPermission;
(function (AccountingLedgerExportPermission) {
    AccountingLedgerExportPermission["CREATE"] = "ledger_export-create";
    AccountingLedgerExportPermission["DOWNLOAD"] = "ledger_export-download";
})(AccountingLedgerExportPermission || (exports.AccountingLedgerExportPermission = AccountingLedgerExportPermission = {}));
var AccountingBankStatementPermission;
(function (AccountingBankStatementPermission) {
    AccountingBankStatementPermission["VIEW"] = "bank_statement-view";
    AccountingBankStatementPermission["IMPORT"] = "bank_statement-import";
    AccountingBankStatementPermission["UPDATE"] = "bank_statement-update";
    AccountingBankStatementPermission["DELETE"] = "bank_statement-delete";
})(AccountingBankStatementPermission || (exports.AccountingBankStatementPermission = AccountingBankStatementPermission = {}));
//# sourceMappingURL=accounting.js.map