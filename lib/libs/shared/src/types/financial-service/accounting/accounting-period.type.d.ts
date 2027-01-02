import { IAccountingApprovalLevel } from './accounting-approval-level.type';
import { IAccounting } from './accounting-common.type';
import { IAccountingCostStatement } from './accounting-cost-statement.type';
export declare namespace IAccountingPeriod {
    interface IPeriod {
        id: string;
        shop_id?: string;
        legal_entity_id: string;
        fiscal_year_id: string;
        period_code: string;
        period_no: number;
        name: string | null;
        start_date: string;
        end_date: string;
        state: 'open' | 'locking' | 'locked';
        lock_round: number;
        state_seq: string;
        current_lock_request_id: string | null;
        last_reopen_request_id: string | null;
        state_changed_at: string;
        state_changed_by: string | null;
        note: string | null;
        created_by: string;
        created_at: string;
        fiscal_year_code: string;
        fiscal_year_start_date: string;
        fiscal_year_end_date: string;
        is_before_books?: boolean;
        next_approval?: IAccountingApprovalLevel.INext | null;
    }
    interface IReopenScope {
        allowed_staff_ids: string[] | null;
        allowed_document_types: string[] | null;
    }
    interface IPeriodReopen extends IReopenScope {
        id: string;
        document_no: string;
        fiscal_period_id: string;
        status: string;
        requested_by: string;
        requested_at: string;
        reason: string | null;
        decided_by: string | null;
        decided_at: string | null;
    }
    interface ILockCheck {
        code: 'ledger_official' | 'previous_period' | 'blocking_queue' | 'stock_events' | 'sales_orders' | 'payroll' | 'prepaid_allocation' | 'deferred_allocation' | 'lodging_nights' | 'trial_balance' | 'close_steps';
        passed: boolean;
        blocks: boolean;
        period_code?: string | null;
        count?: number;
        amount?: string | null;
        unowned?: number;
        state?: 'backfill' | 'silent' | 'waiting' | 'different';
        difference?: string;
        steps?: number[];
    }
    interface IPeriodRow extends IPeriod {
        reopened: boolean;
        reopen: IPeriodReopen | null;
        reopen_request_count: number;
        blocking_rows: number;
        pending_lock: {
            id: string;
            document_no: string;
            fiscal_period_id: string;
            status: string;
            requested_by: string;
            requested_at: string;
            request_note: string | null;
        } | null;
        last_lock: {
            id: string;
            document_no: string;
            requested_by: string;
            requested_at: string;
            approved_by: string | null;
            request_note: string | null;
        } | null;
        pending_reopen: IPeriodReopen | null;
        lock_after: string | null;
        reopen_after: string | null;
    }
    interface IYear {
        id: string;
        code: string;
        name: string | null;
        start_date: string;
        end_date: string;
        prior_statements_issued_on: string | null;
        prior_statements_filed_on: string | null;
        waiting_documents: number;
    }
    interface IList {
        years: IYear[];
        periods: IPeriodRow[];
        lock_needs_approval: boolean;
        reopen_document_types: string[];
    }
    interface ILockWait {
        participant_code: string;
        status: string;
        said_no: boolean;
        posting_count: number;
    }
    interface IStoppedLock {
        document_no: string;
        requested_by: string;
        reason: string | null;
        stopped_at: string | null;
    }
    interface IDetail extends IPeriodRow, IAccounting.IApprovers {
        year?: IYear | null;
        lock_needs_approval: boolean;
        cost_statement?: IAccountingCostStatement.ISummary | null;
        lock_waits?: ILockWait[] | null;
        stopped_lock?: IStoppedLock | null;
        lock_checks: ILockCheck[];
        history: Array<{
            action: string;
            from_state: string | null;
            to_state: string | null;
            actor_id: string | null;
            actor_kind: string;
            reason: string | null;
            occurred_at: string;
        }>;
    }
    interface IYearCreate {
        code: string;
        name?: string | null;
        start_date: string;
        end_date: string;
        periods?: Array<{
            period_code: string;
            name?: string | null;
            start_date: string;
            end_date: string;
        }>;
    }
    interface IUpdate {
        name?: string | null;
        note?: string | null;
        start_date?: string;
        end_date?: string;
    }
    interface IStatementDates {
        issued_on?: string | null;
        filed_on?: string | null;
    }
    interface IOptionalReason {
        reason?: string | null;
    }
    interface IReopenAsk extends IAccounting.IReason {
        staff_ids: string[];
        document_types: string[];
    }
    interface IReopenRequested extends IAccounting.IApprovers {
        request_uid: string;
        document_no: string;
    }
    interface IReopenQuery extends IAccounting.IPageQuery {
        fiscal_year_id?: string;
        period_id?: string;
        search?: string;
        awaiting_me?: string;
        rejected_mine?: string;
        status?: string;
        sort?: string;
        order?: string;
    }
    interface IReopenEntriesQuery extends IAccounting.IScopeQuery {
        request_id?: string;
    }
    interface IReopenRequest extends IReopenScope {
        id: string;
        document_no: string;
        fiscal_period_id: string;
        period_code: string;
        status: string;
        reason: string;
        requested_by: string;
        requested_at: string;
        decided_by: string | null;
        decided_at: string | null;
        decision_note: string | null;
        reopened_lock_round: number;
        period_state: string;
        period_lock_round: number;
        is_last: boolean | null;
    }
    interface IReopenRequestDetail extends IReopenRequest, IAccounting.IApprovers {
        approval_request_id: string | null;
        withdrawn_by?: string | null;
        withdrawn_at?: string | null;
    }
    interface IReopenList extends IAccounting.IPage {
        rows: IReopenRequest[];
        counts: Record<string, number>;
    }
    interface IReopenEntries {
        rows: Array<{
            id: string;
            entry_no: string;
            document_no: string | null;
            source_kind: string;
            source_id: string;
            business_type: string;
            entry_kind: string;
            created_by: string | null;
            created_at: string;
            is_payroll: boolean;
            request_id: string | null;
            amount: string | null;
            amount_hidden: boolean;
        }>;
        hidden: boolean;
        total?: string;
    }
}
