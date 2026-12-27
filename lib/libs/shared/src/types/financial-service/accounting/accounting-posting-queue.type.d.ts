import { IAccounting } from './accounting-common.type';
export declare namespace IAccountingPostingQueue {
    export interface IQuery extends IAccounting.IPageQuery {
        branch_id?: string;
        reason?: string;
        source?: string;
        search?: string;
        from?: string;
        to?: string;
        period_id?: string;
        blocking?: string;
        reopened?: string;
        has_voucher?: string;
        awaiting_me?: string;
        handler?: string;
        status?: string;
        open_periods?: string;
        business_type?: string;
    }
    export interface IHandle extends IAccounting.INote {
        ids?: string[];
    }
    export interface ISourceDecision {
        note?: string | null;
        reason?: string | null;
    }
    interface IVoucher {
        id: string;
        voucher_no: string;
        status: string;
    }
    interface IBase {
        id: string;
        shop_id: string;
        legal_entity_id: string;
        branch_id: string | null;
        source_kind: string;
        source_id: string;
        source_no: string | null;
        source_group: string;
        business_type: string;
        posting_date: string;
        reason_code: string;
        reason_detail: string | null;
        status: string;
        attempts: number;
        amount: string | null;
        is_payroll: boolean;
        journal_entry_id: string | null;
        close_requested_by: string | null;
        closed_by: string | null;
        closed_at: string | null;
        reopened_reason: string | null;
        created_at: string;
        reason_name: string;
        blocks_period_lock: boolean;
        can_acknowledge: boolean;
        voucher: IVoucher | null;
        amount_hidden: boolean;
        period_code: string | null;
        period_state: string | null;
        voucher_type: string | null;
        can_open_source: boolean;
    }
    export interface IRow extends IBase {
        can_handle: boolean;
        waiting_for: string[] | null;
    }
    export interface IList extends IAccounting.IPage {
        rows: IRow[];
        counts: Record<string, number>;
        reasons: Array<{
            code: string;
            name: string;
            count: number;
        }>;
    }
    export interface ISuggestion {
        posting_queue_id: string;
        posting_date: string;
        branch_id: string | null;
        amount: string | null;
        partner_uuid: string | null;
        description: string | null;
        lines: Array<{
            ledger_account_id: string | null;
            account_code: string | null;
            debit: string;
            credit: string;
            description: string | null;
            branch_id: string | null;
            department_id: string | null;
            partner_uuid: string | null;
            dimensions: Record<string, any>;
        }>;
    }
    export interface IDetail extends IBase {
        source_version: number;
        entry_part: string;
        close_reason: string | null;
        updated_at: string;
        reason_description: string;
        partner_uuid: string | null;
        handlers: string[];
        approvers: string[];
        close_approvers: string[];
        can: {
            retry: boolean;
            acknowledge: boolean;
            unacknowledge: boolean;
            close: boolean;
            decide_close: boolean;
            create_voucher: boolean;
        };
        attachments: IAccounting.IAttachment[];
        suggestion: ISuggestion | null;
        history: IAccounting.IHistoryRow[];
    }
    export interface IRetried {
        id: string;
        source_no: string | null;
        outcome: string;
        reason_code: string | null;
        message: string | null;
    }
    export interface ISourceScope {
        staff_id: string;
        source_groups: string[];
    }
    export interface ISourceScopeSave {
        scopes: ISourceScope[];
    }
    export {};
}
