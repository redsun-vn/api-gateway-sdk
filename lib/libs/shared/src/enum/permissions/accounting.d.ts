export declare enum AccountingJournalVoucherPermission {
    VIEW = "journal_voucher-view",
    CREATE = "journal_voucher-create",
    UPDATE = "journal_voucher-update",
    DELETE = "journal_voucher-delete",
    APPROVE = "journal_voucher-approve",
    POST = "journal_voucher-post",
    REVERSE = "journal_voucher-reverse"
}
export declare enum AccountingJournalEntryPermission {
    VIEW = "journal_entry-view"
}
export declare enum AccountingPostingQueuePermission {
    VIEW = "posting_queue-view",
    RESOLVE = "posting_queue-resolve",
    VERIFY_SOURCE = "posting_queue-verify_source"
}
export declare enum AccountingReclassificationVoucherPermission {
    VIEW = "reclassification_voucher-view",
    CREATE = "reclassification_voucher-create",
    APPROVE = "reclassification_voucher-approve"
}
export declare enum AccountingAccountingPeriodPermission {
    VIEW = "accounting_period-view",
    CREATE = "accounting_period-create",
    UPDATE = "accounting_period-update",
    LOCK = "accounting_period-lock",
    APPROVE_LOCK = "accounting_period-approve_lock",
    REQUEST_REOPEN = "accounting_period-request_reopen",
    APPROVE_REOPEN = "accounting_period-approve_reopen"
}
export declare enum AccountingPeriodClosingPermission {
    VIEW = "period_closing-view",
    RUN = "period_closing-run",
    APPROVE = "period_closing-approve",
    COMPLETE_STEP = "period_closing-complete_step"
}
export declare enum AccountingChartOfAccountsPermission {
    VIEW = "chart_of_accounts-view",
    CREATE = "chart_of_accounts-create",
    UPDATE = "chart_of_accounts-update",
    DELETE = "chart_of_accounts-delete"
}
export declare enum AccountingPostingRulePermission {
    VIEW = "posting_rule-view",
    UPDATE = "posting_rule-update",
    CONFIRM = "posting_rule-confirm"
}
export declare enum AccountingAccountingSettingPermission {
    VIEW = "accounting_setting-view",
    UPDATE = "accounting_setting-update"
}
export declare enum AccountingOpeningBalancePermission {
    VIEW = "opening_balance-view",
    CREATE = "opening_balance-create",
    UPDATE = "opening_balance-update",
    DELETE = "opening_balance-delete",
    APPROVE = "opening_balance-approve"
}
export declare enum AccountingLedgerStatePermission {
    VIEW = "ledger_state-view",
    UPDATE = "ledger_state-update",
    APPROVE_OFFICIAL = "ledger_state-approve_official"
}
export declare enum AccountingLedgerMaintenancePermission {
    RECALCULATE_BALANCE = "ledger_maintenance-recalculate_balance",
    REBUILD_TRIAL = "ledger_maintenance-rebuild_trial"
}
export declare enum AccountingApprovalRequestPermission {
    VIEW = "approval_request-view"
}
export declare enum AccountingApprovalPolicyPermission {
    VIEW = "approval_policy-view",
    UPDATE = "approval_policy-update",
    APPROVE = "approval_policy-approve"
}
export declare enum AccountingMoneySourcePermission {
    VIEW = "money_source-view",
    CREATE = "money_source-create",
    UPDATE = "money_source-update"
}
export declare enum AccountingFinanceDashboardPermission {
    VIEW = "finance_dashboard-view"
}
export declare enum AccountingAuditLogPermission {
    VIEW = "audit_log-view"
}
export declare enum AccountingGeneralLedgerPermission {
    VIEW = "general_ledger-view",
    EXPORT = "general_ledger-export"
}
export declare enum AccountingCashLedgerPermission {
    VIEW = "cash_ledger-view",
    EXPORT = "cash_ledger-export"
}
export declare enum AccountingBankLedgerPermission {
    VIEW = "bank_ledger-view",
    EXPORT = "bank_ledger-export"
}
export declare enum AccountingDebtLedgerPermission {
    VIEW = "debt_ledger-view",
    EXPORT = "debt_ledger-export"
}
export declare enum AccountingDebtSettlementPermission {
    VIEW = "debt_settlement-view",
    CREATE = "debt_settlement-create",
    UPDATE = "debt_settlement-update",
    DELETE = "debt_settlement-delete",
    APPROVE = "debt_settlement-approve",
    REVERSE = "debt_settlement-reverse"
}
export declare enum AccountingPurchaseInvoicePermission {
    VIEW = "purchase_invoice-view",
    CREATE = "purchase_invoice-create",
    UPDATE = "purchase_invoice-update",
    DELETE = "purchase_invoice-delete",
    APPROVE = "purchase_invoice-approve",
    REVERSE = "purchase_invoice-reverse",
    CONFIRM_ADJUSTMENT = "purchase_invoice-confirm_adjustment"
}
export declare enum AccountingInventoryReconciliationPermission {
    VIEW = "inventory_reconciliation-view"
}
export declare enum AccountingCostPostingPermission {
    VIEW = "cost_posting-view",
    RESOLVE_ISSUE = "cost_posting-resolve_issue"
}
export declare enum AccountingDebtAssignmentPermission {
    VIEW = "debt_assignment-view",
    UPDATE = "debt_assignment-update"
}
export declare enum AccountingWorkTaskPermission {
    VIEW = "finance_task-view",
    CREATE = "finance_task-create",
    ASSIGN = "finance_task-assign",
    UPDATE = "finance_task-update",
    DELETE = "finance_task-delete"
}
export declare enum AccountingTrialBalancePermission {
    VIEW = "trial_balance-view"
}
