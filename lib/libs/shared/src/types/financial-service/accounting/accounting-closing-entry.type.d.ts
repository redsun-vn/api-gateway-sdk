import { IAccounting } from './accounting-common.type';
export declare namespace IAccountingClosingEntry {
    type Status = 'draft' | 'waiting_approval' | 'approved' | 'posted' | 'rejected' | 'reversed';
    interface IRunRef {
        id: string;
        voucher_no: string;
    }
    interface ILock {
        code: 'runner_cannot_approve' | 'stale' | 'period_locked' | 'year_not_filed_all_locked' | 'batch_in_progress' | 'no_open_period' | 'missing_account';
        staff_ids?: string[];
        period_code?: string | null;
        year?: string | null;
        run?: IRunRef | null;
        run_status?: Status | 'cancelled';
    }
    interface IAction {
        code: 'recalculate' | 'save_draft' | 'submit' | 'save_and_apply' | 'post' | 'cancel_draft' | 'approve' | 'reject' | 'rerun';
        locked: ILock | null;
    }
    interface IRow extends IRunRef {
        legal_entity_id: string;
        period_id: string;
        period_code: string;
        status: Status;
        is_stale: boolean;
        is_self_approval: boolean;
        is_unofficial: boolean;
        result: string;
        run_by: string;
        run_at: string;
        approved_by: string | null;
        approved_at: string | null;
    }
    interface IQuery extends IAccounting.IPageQuery {
        year?: string;
        period_id?: string;
        status?: string;
        stale?: string;
        search?: string;
        sort?: string;
        order?: string;
    }
    interface IPeriod {
        id: string;
        code: string;
        state: 'open' | 'locked' | 'reopened';
        locked: ILock | null;
        previous_open_code: string | null;
    }
    interface IList extends IAccounting.IPage {
        state: 'not_enabled' | 'ready';
        rows: IRow[];
        counts: Record<string, number>;
        years: string[];
        current: {
            period_code: string;
            step: 'done' | 'open';
            reason: 'no_posted_run' | 'stale' | 'waiting_approval' | 'draft' | 'rejected' | 'balances_left' | null;
            last_run: IRunRef | null;
        } | null;
        periods: IPeriod[];
    }
    interface ILine {
        id: string;
        account_code: string;
        account_name: string;
        branch_id: string | null;
        branch_name: string | null;
        description: string | null;
        debit: string | null;
        credit: string | null;
        amount_hidden: boolean;
    }
    interface IStep {
        code: string;
        name: string;
        lines: ILine[];
    }
    interface ICheck {
        code: 'income' | 'cost' | 'result';
        passed: boolean;
        left: Array<{
            account_code: string;
            branch_name: string | null;
            balance: string | null;
        }>;
    }
    interface IDetail extends IRow {
        row_version: number;
        posting_date: string;
        accounting_regime: string;
        description: string;
        entry_count: number;
        steps: IStep[];
        total_debit: string | null;
        total_credit: string | null;
        hidden: {
            reason: 'single_employee' | 'single_employee_account';
            staff_ids: string[];
        } | null;
        checks: ICheck[] | null;
        approver_ids: string[];
        runner_ids: string[];
        submitted_by: string | null;
        submitted_at: string | null;
        posted_at: string | null;
        decision: {
            by: string | null;
            at: string;
            reason: string | null;
        } | null;
        reversed: {
            by: string | null;
            at: string;
        } | null;
        replaced_by: IRunRef | null;
        period_reopened: boolean;
        has_lock_request: boolean;
        missing_account: {
            code: string;
            staff_ids: string[];
        } | null;
        actions: IAction[];
        history: Array<{
            id: string;
            action: string;
            actor_id: string | null;
            at: string;
            reason: string | null;
            on_behalf_of?: string | null;
            delegation_no?: string | null;
        }>;
    }
    interface ICreate {
        period_id: string;
    }
    interface ISeen {
        row_version: number;
    }
    interface IUpdate extends ISeen {
        description: string;
    }
    interface IReject extends ISeen, IAccounting.IReason {
    }
    interface ISaved extends IRunRef {
        status: Status;
        row_version: number;
        result?: string;
    }
    interface ITaxSuggestionQuery extends IAccounting.IScopeQuery {
        period_id: string;
    }
    interface ITaxSuggestion {
        suggestion: {
            period_id: string;
            period_code: string;
            quarter: number;
            year: number;
            posting_date: string;
            description: string;
            lines: Array<{
                side: 'debit' | 'credit';
                ledger_account_id: string;
                account_code: string;
                account_name: string;
            }>;
            year_revenue: string;
            hint: {
                code: 'exempt' | 'reduced';
                revenue_limit: string;
                rate: string | null;
                legal_basis: string;
            } | null;
        } | null;
    }
}
