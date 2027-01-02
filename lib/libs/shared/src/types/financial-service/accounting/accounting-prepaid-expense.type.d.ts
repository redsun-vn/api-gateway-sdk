import { IAccounting } from './accounting-common.type';
import { IAccountingVoucher } from './accounting-voucher.type';
export declare namespace IAccountingPrepaidExpense {
    interface IQuery extends IAccounting.IPageQuery {
        kind?: string;
        status?: string;
        period?: string;
        q?: string;
    }
    interface ISourceQuery extends IAccounting.IPageQuery {
        q?: string;
        card_id?: string;
    }
    interface ICreate {
        kind: 'prepaid' | 'tools';
        source_ref: string;
        name: string;
        total_amount: string;
        start_date: string;
        first_period_method: 'full_month' | 'from_start_date';
        periods: number;
        expense_account_id: string;
        branch_id: string;
        quantity?: number | null;
        using_department_id?: string | null;
    }
    interface IUpdate extends ICreate {
        content_version: number;
    }
    interface IVersioned extends IAccounting.INote {
        content_version: number;
    }
    interface ISaved {
        id: string;
        card_no: string;
        status: string;
        content_version: number;
    }
    interface ISubmitted extends IAccounting.IApprovers {
        status: string;
    }
    interface IMissedMonth {
        month: string;
        run_id: string;
        run_no: string;
        amount: string;
    }
    interface IApproved {
        status: string;
        missed_months: IMissedMonth[];
    }
    interface IChangeSchedule extends IAccounting.IReason {
        kind: 'edit' | 'stop' | 'write_off';
        remaining_periods?: number | null;
        month?: string | null;
        quantity?: number | null;
    }
    interface IScheduleChangeSent extends IAccounting.IApprovers {
        id: string;
    }
    interface IApproveChange extends IAccounting.INote {
        change_id: string;
    }
    interface IRejectChange extends IAccounting.IReason {
        change_id: string;
    }
    interface IReplace extends ICreate, IAccounting.IReason {
    }
    interface IReplacementRequested extends IAccounting.IApprovers {
        request_id: string | null;
        replacement_id: string;
        replacement_no: string;
    }
    interface ISource {
        ref: string;
        source_kind: string;
        source_id: string;
        document_no: string | null;
        document_date: string;
        description: string | null;
        branch_id: string | null;
        amount: string | null;
        journal_entry_id: string;
        entry_no: string;
    }
    interface ISourceList extends IAccounting.IPage {
        rows: ISource[];
        defaults: {
            today: string;
            expense_account_id: string | null;
            tool_period_limit: number;
        };
    }
    interface IRow {
        id: string;
        card_no: string;
        name: string;
        kind: string;
        status: string;
        is_opening: boolean;
        total_amount: string;
        allocated_amount: string;
        remaining_amount: string;
        allocated_periods: number;
        periods: number;
        quantity: number | null;
        using_department_id: string | null;
        branch_id: string | null;
        marks: string[];
        has_pending_change: boolean;
        created_by: string | null;
    }
    interface ITotals {
        total_amount: string;
        allocated_amount: string;
        remaining_amount: string;
    }
    interface IList extends IAccounting.IPage {
        rows: IRow[];
        totals: ITotals;
        counts: Record<string, number>;
        has_tools: boolean;
        ledger_state: string;
    }
    interface IScheduleRow {
        order_no: number;
        month: string;
        amount: string;
        cumulative: string;
        remaining: string;
        mark: string | null;
        run_id: string | null;
        run_no: string | null;
    }
    interface IScheduleChange extends IAccounting.IApprovers {
        id: string;
        kind: string;
        reason: string;
        remaining_periods: number | null;
        month: string | null;
        quantity: number | null;
        requested_by: string;
        requested_at: string;
        schedule: IScheduleRow[];
        missed_months: IMissedMonth[];
        obstacle: string | null;
    }
    interface IDifference {
        field: string;
        before: string | null;
        after: string | null;
    }
    interface IReplacementRequest extends IAccounting.IApprovers {
        id: string;
        request_code: string;
        correction_no: string | null;
        kind: string;
        reason: string | null;
        requested_by: string;
        requested_at: string;
        replacement_id: string;
        replacement_no: string;
        content_version: number;
        differences: IDifference[];
    }
    interface ICardLink {
        id: string;
        card_no: string;
        status: string;
    }
    interface ISourceCard extends ICardLink {
        allocated_months: string[];
    }
    interface IClosedMonth {
        month: string;
        amount: string;
        run_month: string | null;
    }
    interface IDetail {
        id: string;
        legal_entity_id: string;
        card_no: string;
        name: string;
        kind: string;
        status: string;
        is_opening: boolean;
        source: ISource | null;
        source_ref: string | null;
        total_amount: string;
        allocated_amount: string;
        remaining_amount: string;
        allocated_periods: number;
        start_date: string;
        first_period_method: string;
        periods: number;
        expense_account_id: string;
        expense_account_code: string | null;
        expense_account_name: string | null;
        branch_id: string | null;
        quantity: number | null;
        using_department_id: string | null;
        opening_allocated_amount: string | null;
        opening_original_amount: string | null;
        content_version: number;
        marks: string[];
        editors: string[];
        created_by: string | null;
        created_at: string;
        submitted_by: string | null;
        submitted_at: string | null;
        approved_by: string | null;
        approved_at: string | null;
        rejected_by: string | null;
        rejected_at: string | null;
        reject_reason: string | null;
        cancelled_by: string | null;
        cancelled_at: string | null;
        cancel_reason: string | null;
        reversed_by: string | null;
        reversed_at: string | null;
        reverse_reason: string | null;
        waiting_acceptance: boolean;
        replacement_reason: string | null;
        replaces: ICardLink | null;
        replaced_by: ICardLink | null;
        schedule: IScheduleRow[];
        missed_months: IMissedMonth[];
        closed_months?: IClosedMonth[];
        change: IScheduleChange | null;
        replacement_request: IReplacementRequest | null;
        approvers: string[];
        reversers: string[];
        may: {
            create: boolean;
            update: boolean;
            delete: boolean;
            approve: boolean;
            reverse: boolean;
        };
        obstacles: {
            approve: string | null;
            reverse: string | null;
            replace: string | null;
            change: string | null;
        };
        ledger_state: string;
        tool_period_limit: number;
        history: IAccountingVoucher.IHistoryRow[];
    }
    interface IReportRow extends ITotals {
        id: string;
        card_no: string;
        name: string;
        kind: string;
    }
    interface IExplanation {
        kind: string;
        card_id: string | null;
        card_no: string | null;
        document_no: string | null;
        amount: string | null;
    }
    interface IReport {
        rows: IReportRow[];
        totals: ITotals;
        as_of: string;
        account_id: string | null;
        account_code: string | null;
        account_name: string | null;
        ledger_balance: string | null;
        difference: string | null;
        explanations: IExplanation[];
        ledger_state: string;
    }
}
