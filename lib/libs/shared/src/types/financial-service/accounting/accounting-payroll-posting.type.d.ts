import { IAccounting } from './accounting-common.type';
export declare namespace IAccountingPayrollPosting {
    type IAmount = string | null;
    interface IQuery extends IAccounting.IPageQuery {
        from?: string;
        to?: string;
        branch_id?: string;
        department_id?: string;
        s?: string;
        status?: string;
        sort?: string;
        direction?: string;
    }
    interface IExportQuery extends IQuery {
        view?: string;
    }
    interface INotices {
        ledger_state: string;
        hr_unavailable: boolean;
        backfill_running: boolean;
        manual_payment_count: number;
    }
    interface IStatusCounts {
        all: number;
        not_posted: number;
        queued: number;
        not_fully_paid: number;
        rejected: number;
        matched: number;
    }
    interface ISheetRow {
        id: string;
        legal_entity_id: string;
        branch_id: string | null;
        period: string;
        hr_status: string;
        payslip_count: number;
        gross_income: IAmount;
        net_pay: IAmount;
        paid: IAmount;
        remaining: IAmount;
        payment_pending?: boolean | null;
        posting_status: string;
        waiting_count: number;
        is_fully_paid: boolean;
        is_matched: boolean;
        figures_hidden: boolean;
    }
    interface ISheets extends IAccounting.IPage, INotices {
        rows: ISheetRow[];
        status_counts: IStatusCounts;
    }
    interface IMonthRow {
        id: string;
        legal_entity_id: string;
        period: string;
        hr_income: IAmount;
        ledger_income: IAmount;
        hr_employer_insurance: IAmount;
        ledger_employer_insurance: IAmount;
        hr_union_fee: IAmount;
        ledger_union_fee: IAmount;
        difference: IAmount;
        match_status: string;
        waiting_count: number;
        period_state: string | null;
        posted_to_period: string | null;
        figures_hidden: boolean;
    }
    interface ISummary {
        period: string;
        approved: IAmount;
        posted: IAmount;
        paid: IAmount;
        difference: IAmount;
    }
    interface IReconciliation extends INotices {
        allowed: boolean;
        rows: IMonthRow[];
        summary: ISummary | null;
    }
    interface ITotals {
        gross_income: IAmount;
        employer_insurance: IAmount;
        union_fee: IAmount;
        net_pay: IAmount;
        paid: IAmount;
        remaining: IAmount;
        ledger_total: IAmount;
        difference: IAmount;
    }
    interface IDepartmentRow {
        department_id: string | null;
        department_name: string | null;
        cost_type: string | null;
        cost_type_unset: boolean;
        gross_income: IAmount;
        employer_insurance: IAmount;
        union_fee: IAmount;
        ledger_total: IAmount;
        difference: IAmount;
    }
    interface IPersonRow {
        salary_calculation_id: string;
        salary_calculation_code: string;
        staff_id: string;
        department_id: string | null;
        gross_income: string;
        withheld_insurance: string;
        income_tax: string;
        advance_deducted: string;
        net_pay: string;
        paid: string;
        is_paid: boolean;
        posting_status: string;
    }
    interface IAccountRow {
        account_code: string | null;
        account_name: string | null;
        is_merged: boolean;
        debit: IAmount;
        credit: IAmount;
    }
    interface IEntryRow {
        journal_entry_id: string;
        entry_no: string;
        posting_date: string;
        document_no: string | null;
        staff_id: string | null;
        is_reversal: boolean;
        is_reversed: boolean;
        amount: string;
    }
    interface IWaitingRow {
        id: string;
        reason_code: string;
        reason_detail: string;
        document_no: string | null;
        posting_date: string;
    }
    interface IManualPayment {
        voucher_id: string;
        voucher_no: string | null;
        staff_id: string;
        period: string;
    }
    interface IDetail extends INotices {
        id: string;
        view: string;
        legal_entity_id: string;
        branch_id: string | null;
        period: string;
        hr_status: string | null;
        payslip_count: number;
        approver_ids: string[];
        totals: ITotals;
        payment_pending?: boolean | null;
        departments: IDepartmentRow[];
        people: IPersonRow[] | null;
        accounts: IAccountRow[];
        entries: IEntryRow[] | null;
        waiting: IWaitingRow[];
        manual_payments: IManualPayment[] | null;
        figures_hidden: boolean;
    }
}
