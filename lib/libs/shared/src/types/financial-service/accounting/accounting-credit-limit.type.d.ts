import { IAccountingApprovalLevel } from './accounting-approval-level.type';
import { IAccounting } from './accounting-common.type';
import { IAccountingOpenItem } from './accounting-open-item.type';
import { IAccountingVoucher } from './accounting-voucher.type';
export declare namespace IAccountingCreditLimit {
    interface IQuery extends IAccounting.IPageQuery {
        status?: string;
        partner_uuid?: string;
        q?: string;
    }
    interface ITerms {
        credit_limit: string;
        max_overdue_days: number;
        effective_from: string;
    }
    interface IRow {
        partner_uuid: string;
        partner: IAccountingOpenItem.IPartner | null;
        current: ITerms | null;
        next: ITerms | null;
        ledger_balance: string;
        unposted: string;
        used: string;
        available: string | null;
        is_stale: boolean;
        open_request: {
            id: string;
            request_no: string;
            status: string;
        } | null;
    }
    interface IList extends IAccounting.IPage {
        rows: IRow[];
        ledger_state: string;
        block_mode: string;
        waiting_requests: number;
        held_orders: number | null;
        partners_unavailable: boolean;
    }
    interface ISetting {
        legal_entity_id: string;
        block_mode: string;
        ledger_state: string;
        is_applied: boolean;
        can_edit?: boolean;
        updated_by: string | null;
        updated_at: string | null;
        editors: string[];
        proposers: string[];
        approvers: string[];
        releasers: string[];
    }
    interface ISettingSave {
        block_mode: 'off' | 'warn' | 'hold';
    }
    interface IRequestQuery extends IAccounting.IPageQuery {
        status?: string;
        partner_uuid?: string;
        q?: string;
    }
    interface IRequestMay {
        update: boolean;
        submit: boolean;
        withdraw: boolean;
        cancel: boolean;
        approve: boolean;
    }
    interface IRequestRow {
        id: string;
        request_no: string;
        status: string;
        legal_entity_id: string;
        partner_uuid: string;
        partner: IAccountingOpenItem.IPartner | null;
        before: ITerms | null;
        proposed: ITerms;
        reason: string;
        proposer_id: string;
        content_version: number;
        created_at: string;
        submitted_at: string | null;
        decided_by: string | null;
        decided_at: string | null;
        reject_reason: string | null;
        approval_request_id: string | null;
        approvers: string[];
        may: IRequestMay;
    }
    interface IRequestList extends IAccounting.IPage {
        rows: IRequestRow[];
        waiting_requests: number;
        partners_unavailable: boolean;
    }
    interface IRequestDetail extends IRequestRow {
        ledger_balance: string;
        history: IAccountingVoucher.IHistoryRow[];
    }
    interface IRequestCreate {
        partner_uuid: string;
        credit_limit: string;
        max_overdue_days: number;
        effective_from: string;
        reason: string;
    }
    interface IRequestUpdate extends Omit<IRequestCreate, 'partner_uuid'> {
        content_version: number;
    }
    interface IVersioned extends IAccounting.INote {
        content_version: number;
    }
    interface ISaved {
        id: string;
        request_no: string;
        status: string;
        content_version: number;
    }
    interface IApproved extends IAccounting.IDone {
        next_approval?: IAccountingApprovalLevel.INext | null;
    }
    interface ISubmitted extends IAccounting.IApprovers {
        status: string;
    }
    interface IHoldQuery extends IAccounting.IPageQuery {
        status?: string;
        partner_uuid?: string;
        q?: string;
    }
    interface IHold {
        order_id: string;
        order_code: string;
        legal_entity_id: string;
        branch_id: string | null;
        partner_uuid: string;
        partner: IAccountingOpenItem.IPartner | null;
        status: string;
        order_amount: string;
        credit_limit: string;
        used_amount: string;
        exceeded_by: string;
        is_stale: boolean;
        maker_id: string | null;
        held_at: string;
        released_by: string | null;
        released_at: string | null;
        release_reason: string | null;
        is_self_released: boolean;
    }
    interface IHoldRow extends IHold {
        release: string | null;
        releasers: string[];
    }
    interface IHoldList extends IAccounting.IPage {
        rows: IHoldRow[];
        held_orders: number;
        overridden_orders: number;
        partners_unavailable: boolean;
    }
    interface IReleased {
        order_id: string;
        status: string;
        is_self_released: boolean;
    }
    interface IOrdersQuery {
        order_ids: string;
    }
}
