import { IAccountingApprovalLevel } from './accounting-approval-level.type';
import { IAccounting } from './accounting-common.type';
export declare namespace IAccountingApproval {
    interface IQuery extends IAccounting.IPageQuery {
        tab?: string;
        section?: string;
        type?: string;
        maker?: string;
        waiting?: string;
        search?: string;
        from?: string;
        to?: string;
        branch_id?: string;
        self_approved?: string;
        without_approver?: string;
    }
    interface IProposedPolicy {
        gate_code: string;
        scope_kind?: string;
        scope_id?: string | null;
        document_type_code?: string | null;
        approval_required?: boolean;
        requester_may_approve?: boolean;
        approver_staff_ids?: string[] | null;
        effective_from?: string | null;
        threshold_amount?: string | null;
        split_window_days?: number | null;
        levels?: IAccountingApprovalLevel.ILevel[] | null;
    }
    interface IPolicyChange extends IProposedPolicy, IAccounting.IReason {
    }
    interface IRequest extends IAccounting.IApprovers {
        id: string;
        shop_id: string;
        request_code: string;
        resource_code: string;
        record_id: string;
        record_no: string | null;
        correction_no: string | null;
        partner_name?: string | null;
        receiver_staff_id?: string | null;
        approval_reason?: string | null;
        combined_amount?: string | null;
        blocks_period?: boolean;
        gate_code: string;
        legal_entity_id: string | null;
        branch_id: string | null;
        proposed_change: Record<string, any> | null;
        requester_may_approve: boolean;
        separation_fixed: boolean;
        status: string;
        author_id: string;
        requested_by: string;
        requested_at: string;
        submit_note: string | null;
        closed_at: string | null;
        decided_by: string | null;
        decided_at: string | null;
        decision_note: string | null;
        is_self_approval: boolean | null;
        is_payroll: boolean | null;
        content_version: number | null;
        description: string | null;
        amount: string | null;
        permission: string | null;
        hidden: boolean;
        can_decide: boolean;
        can_withdraw: boolean;
        type: string;
        attachment_count: number;
        replacement_no: string | null;
        replaces_no: string | null;
        current_level?: number;
        total_levels?: number;
        delegates?: IAccountingApprovalLevel.IDelegate[];
        on_behalf_of?: IAccountingApprovalLevel.IDelegate | null;
        due_at?: string | null;
        overdue?: boolean;
    }
    interface ISummary {
        documents: number;
        amount: string;
        amount_excludes_hidden: boolean;
        long_wait: number;
        corrections: number;
        others: number;
    }
    interface IRequestDetail extends IRequest {
        steps?: IAccountingApprovalLevel.IStep[];
        history: IAccounting.IHistoryRow[];
    }
    interface IList extends IAccounting.IPage {
        rows: IRequest[];
        types: Array<{
            type: string;
            count: number;
        }>;
        summary: ISummary;
        sections: {
            reissue: number;
            documents: number;
        };
        counts: {
            pending: number | null;
            mine: number | null;
            no_approver: number | null;
            department: number | null;
        };
    }
    interface IGate {
        code: string;
        permission: string;
        resource: string;
        fixed: boolean;
        alone: boolean;
        required: boolean;
        configurable: boolean;
    }
    interface IPolicy {
        id: string;
        shop_id: string;
        code: string;
        resource_code: string;
        document_type_code: string | null;
        gate_code: string;
        scope_kind: string;
        scope_id: string | null;
        version_no: number;
        effective_from: string;
        effective_to: string | null;
        status: string;
        approval_required: boolean;
        requester_may_approve: boolean;
        levels: Array<{
            level_no: number;
            approver_staff_ids: string[] | null;
            approver_permission_code: string;
            condition?: IAccountingApprovalLevel.ICondition | null;
            due_hours?: number | null;
        }>;
        change_ref: string | null;
        origin_kind: string;
        first_used_at: string | null;
        threshold_amount: string | null;
        split_window_days: number | null;
        unassigned_since: string | null;
        row_version: number;
        created_by: string;
        created_at: string;
    }
    interface IPolicies {
        gates: IGate[];
        policies: IPolicy[];
    }
    interface IPolicyChangeRow {
        id: string;
        document_no: string;
        policy_code: string;
        proposed: Record<string, any>;
        status: string;
        removes_separation: boolean;
        reason: string;
        requested_by: string;
        requested_at: string;
        decided_by: string | null;
        decided_at: string | null;
        decision_note: string | null;
        policy_id: string | null;
        effective_from: string | null;
    }
    interface IPolicyChanged {
        change_request_id: string;
        policy_id: string | null;
        effective_from: string | null;
    }
    interface IAuditQuery extends IAccounting.IPageQuery {
        resource?: string;
        actor?: string;
        kind?: string;
        search?: string;
        from?: string;
        to?: string;
    }
    interface IAuditRow extends IAccounting.IChangeRow {
        shop_id: string;
        legal_entity_id: string | null;
        branch_id: string | null;
        owner_partner_id: string | null;
        document_code: string | null;
        line_ref: string | null;
        entry_kind: string;
        implementer_grant_id: string | null;
        command_class: string;
        channel: string;
        request_ref: string | null;
        reject_reason_code: string | null;
        approval_request_id: string | null;
        is_payroll: boolean;
        hidden: boolean;
    }
    interface IAuditList extends IAccounting.IPage {
        rows: IAuditRow[];
    }
}
