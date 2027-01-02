import { IAccounting } from './accounting-common.type';
export declare namespace IAccountingApprovalDelegation {
    interface IQuery extends IAccounting.IPageQuery {
        tab?: string;
        mine?: string;
        from?: string;
        to?: string;
        search?: string;
        staff_ids?: string;
        permission_codes?: string;
    }
    interface ICreate {
        delegator_id: string;
        delegate_id: string;
        from_date: string;
        to_date: string;
        permission_codes: string[];
        scope_kind: string;
        scope_id?: string | null;
        reason: string;
        extends_id?: string | null;
    }
    interface ICreated extends IAccounting.IApprovers {
        id: string;
        document_no: string;
        status: string;
    }
    interface IDecided {
        id: string;
        status: string;
    }
    interface IRow {
        id: string;
        document_no: string;
        legal_entity_id: string;
        delegator_id: string;
        delegate_id: string;
        from_date: string;
        to_date: string;
        permission_codes: string[];
        scope_kind: string;
        scope_id: string | null;
        reason: string;
        status: string;
        used_count: number;
        extends_id: string | null;
        extends_no: string | null;
        created_by: string;
        created_at: string;
        decided_by: string | null;
        decided_at: string | null;
        decision_note: string | null;
        revoked_by: string | null;
        revoked_at: string | null;
        revoke_reason: string | null;
        approval_request_id: string | null;
        approvers: string[];
        can_decide: boolean;
        can_revoke: boolean;
        can_extend: boolean;
        extend_block: string | null;
        extension_no?: string | null;
        extension_status?: string | null;
        extend_until: string | null;
    }
    interface IWork {
        permission_code: string;
        whole_entity: boolean;
        branch_ids: string[];
        needs_whole_entity: boolean;
    }
    interface IForm extends IAccounting.IApprovers {
        today: string;
        delegators: Array<{
            staff_id: string;
            works: IWork[];
        }>;
        excluded_staff_ids: string[];
    }
    interface IList extends IAccounting.IPage {
        rows: IRow[];
        counts: {
            active: number;
            pending: number;
            scheduled: number;
            ended: number;
            all: number;
        };
        max_days: number;
        form: IForm | null;
    }
    interface IUse {
        approval_request_id: string;
        resource_code: string;
        record_id: string;
        record_no: string | null;
        gate_code: string;
        level_no: number;
        decision: string;
        decided_by: string;
        decided_at: string;
    }
    interface IDetail extends IRow {
        uses: IUse[];
        history: IAccounting.IHistoryRow[];
    }
    interface IReceivedRow {
        id: string;
        document_no: string;
        legal_entity_id: string;
        delegator_id: string;
        from_date: string;
        to_date: string;
        permission_codes: string[];
        scope_kind: string;
        scope_id: string | null;
        status: string;
    }
    interface IReceived {
        rows: IReceivedRow[];
    }
}
