import { IAccountingApprovalLevel } from './accounting-approval-level.type';
import { IAccounting } from './accounting-common.type';
export declare namespace IAccountingCostAllocation {
    type Basis = 'fixed_ratio' | 'revenue' | 'headcount';
    type Status = 'waiting_approval' | 'posted' | 'rejected' | 'reversed';
    interface INamed {
        code: string;
        name: string;
    }
    interface IAccount {
        id: string;
        account_code: string;
        name: string;
    }
    interface ITarget extends INamed {
        ratio: string | null;
        current_ratio: string | null;
        account: IAccount | null;
    }
    interface IRule {
        id: string;
        name: string;
        basis: Basis;
        status: 'active' | 'inactive';
        row_version: number;
        source_accounts: IAccount[];
        source_item: INamed | null;
        source_branch: INamed | null;
        target_dimension: INamed;
        targets: ITarget[];
        effective_from: string;
        effective_to: string | null;
        updated_by: string;
        updated_at: string;
    }
    interface IRuleCommon {
        working_month: string | null;
        choosable_accounts: Array<IAccount & {
            is_postable: boolean;
        }>;
        editor_ids: string[];
    }
    interface IRuleList extends IRuleCommon {
        rules: IRule[];
    }
    interface IRuleDetail extends IRuleCommon {
        rule: IRule;
        history: Array<{
            id: string;
            action: string;
            actor_id: string | null;
            at: string;
            changed_fields: string[];
        }>;
    }
    interface IRuleSave {
        action: 'save' | 'activate' | 'deactivate';
        id?: string;
        row_version?: number;
        name?: string;
        source_account_ids?: string[];
        source_item_code?: string | null;
        source_branch_id?: string | null;
        basis?: Basis;
        target_dimension?: string;
        targets?: Array<{
            code: string;
            ratio?: string | null;
            ledger_account_id?: string | null;
        }>;
        effective_from?: string;
        effective_to?: string | null;
    }
    interface IRuleSaved {
        id: string;
        row_version: number;
    }
    interface IRunRef {
        id: string;
        voucher_no: string;
    }
    interface IRunLock {
        code: 'ledger_off' | 'not_started' | 'period_locked' | 'pending' | 'posted' | 'nothing' | 'no_rule';
        message: string;
        run: IRunRef | null;
    }
    interface IRunQuery extends IAccounting.IPageQuery {
        period_id?: string;
    }
    interface IRunRow extends IRunRef {
        legal_entity_id: string;
        period_id: string;
        period_code: string;
        version: number;
        status: Status;
        total: string | null;
        line_count: number;
        is_hidden: boolean;
        is_payroll: boolean;
        is_unofficial: boolean;
        is_self_approval: boolean;
        is_self_reversal: boolean;
        run_by: string;
        run_at: string;
        approved_by: string | null;
        approved_at: string | null;
    }
    interface IRunList extends IAccounting.IPage {
        state: 'not_enabled' | 'ready';
        is_unofficial: boolean;
        waiting_count: number;
        rows: IRunRow[];
        periods: Array<{
            id: string;
            code: string;
            state: 'open' | 'reopened' | 'locked';
        }>;
        may_run: boolean;
        run_period_id: string | null;
        run_lock: IRunLock | null;
    }
    interface ILine {
        rule_id: string;
        rule_name: string;
        basis: Basis;
        target_dimension: string;
        target_dimension_name: string;
        source_account: IAccount;
        target_code: string;
        target_name: string;
        ratio: string;
        amount: string | null;
        receiving_account: IAccount;
    }
    interface ISkipped {
        rule_id: string;
        name: string;
        reason: 'no_cost' | 'no_base';
        message: string;
    }
    interface ICreate {
        period_id: string;
    }
    interface IPreview {
        period_id: string;
        period_code: string;
        version: number;
        lock: IRunLock | null;
        posts_at_once: 'self_approval' | 'no_approval' | 'trial' | null;
        approver_ids: string[];
        lines: ILine[];
        total: string | null;
        skipped: ISkipped[];
        is_hidden: boolean;
    }
    interface IEntryLine extends IAccounting.IMoney {
        account_code: string;
        account_name: string;
        description: string | null;
        branch_name: string | null;
        department_name: string | null;
        cost_item_name: string | null;
        other_names: string[];
    }
    interface IEntryRef {
        id: string;
        entry_no: string;
    }
    interface ISheet extends IRunRow {
        row_version: number;
        posting_date: string;
        target_dimension: string | null;
        lines: ILine[];
        skipped: ISkipped[];
        entry_lines: IEntryLine[];
        posted_entries: IEntryRef[];
        reversal_entries: IEntryRef[];
    }
    interface IPrint extends ISheet {
        header: IAccounting.IExportHeader;
    }
    interface IAction {
        code: 'approve' | 'reject' | 'reverse' | 'request_reversal' | 'approve_reversal' | 'reject_reversal' | 'withdraw_reversal';
        locked: {
            code: 'period_locked' | 'year_not_filed_all_locked' | 'runner_cannot_approve' | 'runner_cannot_reverse' | 'reversal_asked';
            staff_ids: string[];
        } | null;
    }
    interface IDecision {
        by: string | null;
        at: string;
        reason: string | null;
    }
    interface IDetail extends ISheet {
        approver_ids: string[];
        reverser_ids: string[];
        level: {
            current: number;
            total: number;
        } | null;
        request: {
            id: string;
            correction_no: string | null;
            requested_by: string;
            requested_at: string;
            reason: string | null;
            approver_ids: string[];
        } | null;
        actions: IAction[];
        decision: IDecision | null;
        reversal: IDecision | null;
        history: Array<{
            id: string;
            action: string;
            actor_id: string | null;
            at: string;
            reason: string | null;
            level_no?: number | null;
            on_behalf_of?: string | null;
            delegation_no?: string | null;
        }>;
    }
    interface ISeen {
        row_version: number;
    }
    interface IApprove extends ISeen, IAccounting.INote {
    }
    interface IRefuse extends ISeen, IAccounting.IReason {
    }
    interface ISaved extends IRunRef {
        status: Status;
        version: number;
        row_version: number;
        period_code: string;
        is_self_approval: boolean;
        next?: IAccountingApprovalLevel.INext | null;
    }
    interface IReversalRequested {
        request_id: string | null;
        correction_no: string | null;
        approver_ids: string[];
    }
}
