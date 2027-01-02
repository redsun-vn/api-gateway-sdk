import { IAccountingApprovalLevel } from './accounting-approval-level.type';
import { IAccounting } from './accounting-common.type';
import { IAccountingApproval } from './accounting-approval.type';
export declare namespace IAccountingApprovalPolicy {
    interface IOverviewQuery extends IAccounting.IScopeQuery {
        scope_kind?: string;
        branch_id?: string;
    }
    interface IRow {
        gate_code: string;
        group: string;
        permission: string;
        fixed: boolean;
        alone: boolean;
        approval_required: boolean;
        requester_may_approve: boolean;
        approver_staff_ids: string[] | null;
        holders: string[];
        threshold_amount: string | null;
        split_window_days: number | null;
        version_no: number | null;
        effective_from: string | null;
        scheduled: IScheduled | null;
        pending: IPending | null;
        waits_for_duties: boolean;
        levels?: IAccountingApprovalLevel.ILevel[];
        several_levels?: boolean;
        scope_kind?: string | null;
        scope_id?: string | null;
        own_rules?: Array<{
            scope_kind: string;
            scope_id: string;
        }>;
    }
    interface IScheduled {
        change_request_id: string | null;
        version_no: number;
        effective_from: string;
        approval_required: boolean;
        requester_may_approve: boolean;
        approver_staff_ids: string[] | null;
        threshold_amount: string | null;
        split_window_days: number | null;
        levels?: IAccountingApprovalLevel.ILevel[];
        can_cancel: boolean;
    }
    interface IPending {
        change_request_id: string;
        document_no: string;
        reason: string;
        requested_by: string;
        requested_at: string;
        proposed: IAccountingApproval.IProposedPolicy;
        approvers: string[];
        can_decide: boolean;
        can_cancel: boolean;
    }
    interface IFixedGate {
        no: number;
        gate_code: string;
        permission: string;
        alone: boolean;
        holders: string[];
    }
    interface IDutySource {
        id: string;
        code: string;
        name: string;
        type: string;
        is_till: boolean;
        branch_id: string | null;
        keeper_ids: string[];
        suggested_keeper_ids: string[];
        change_waiting: boolean;
    }
    interface IDuties {
        done: boolean;
        left: number;
        sources: IDutySource[];
        confirmers: Array<{
            staff_id: string;
            missing_keys: string[];
        }>;
        conflicts: Array<{
            staff_id: string;
            rule: string;
            level: string;
        }>;
        missing_closing_approver: boolean;
    }
    interface IOverview {
        legal_entity_id: string;
        ledger_state: 'not_enabled' | 'trial' | 'official';
        single_person: boolean;
        first_time: boolean;
        needs_second_person: boolean;
        exempt_reason: string | null;
        second_approvers: string[];
        separation_delay_hours: number;
        default_threshold_amount: string;
        rows: IRow[];
        fixed_gates: IFixedGate[];
        duties: IDuties;
        can: {
            request: boolean;
            change_keepers: boolean;
        };
    }
    interface IRequest extends IAccounting.IReason {
        changes: IRequestedChange[];
    }
    interface IRequestedChange extends IAccountingApproval.IProposedPolicy {
        expected_version_no?: number | null;
    }
    interface IRequested {
        changes: IAccountingApproval.IPolicyChanged[];
        approvers: string[];
    }
    interface IHistoryRow {
        id: string;
        gate_code: string;
        scope_kind: string;
        scope_id: string | null;
        version_no: number;
        effective_from: string;
        status: string;
        requested_by: string;
        requested_at: string;
        approved_by: string | null;
        first_time: boolean;
        reason: string | null;
        before: ISettings | null;
        after: ISettings;
    }
    interface ISettings {
        approval_required: boolean;
        requester_may_approve: boolean;
        approver_staff_ids: string[] | null;
        threshold_amount: string | null;
        split_window_days: number | null;
        levels?: IAccountingApprovalLevel.ILevel[];
    }
    interface IHistoryQuery extends IAccounting.IPageQuery {
        gate_code?: string;
    }
    interface IHistory extends IAccounting.IPage {
        rows: IHistoryRow[];
    }
}
