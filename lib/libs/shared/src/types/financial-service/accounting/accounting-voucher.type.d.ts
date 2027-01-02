import { IAccountingApprovalLevel } from './accounting-approval-level.type';
import { IAccounting } from './accounting-common.type';
import { IAccountingVoucherCorrection } from './accounting-voucher-correction.type';
export declare namespace IAccountingVoucher {
    interface IQuery extends IAccounting.IPageQuery {
        status?: string;
        branch_id?: string;
        search?: string;
        purpose?: string;
        created_by?: string;
        mine?: string;
        awaiting_me?: string;
        not_posted?: string;
        replacement?: string;
        account?: string;
        from?: string;
        to?: string;
        period_id?: string;
    }
    interface ILineCreate extends IAccounting.IForeign {
        ledger_account_id: string;
        debit?: string | null;
        credit?: string | null;
        description?: string | null;
        branch_id?: string | null;
        department_id?: string | null;
        partner_uuid?: string | null;
        dimensions?: Record<string, any>;
    }
    interface ICreate {
        posting_date: string;
        document_date?: string;
        branch_id?: string | null;
        description: string;
        lines: ILineCreate[];
        purpose?: string;
        is_payroll?: boolean;
        voucher_no?: string;
        posting_queue_id?: string | null;
        metadata?: Record<string, any>;
        copied_from_id?: string;
        template_id?: string;
    }
    interface IUpdate extends ICreate {
        content_version: number;
    }
    interface ISubmit extends IAccounting.INote {
        content_version?: number;
    }
    interface IApprove extends IAccounting.INote {
        content_version: number;
        post?: boolean;
    }
    interface ISaved {
        id: string;
        voucher_no: string;
        status: string;
        content_version: number;
    }
    interface IApproved extends ISaved {
        not_posted_reason: string | null;
        next_approval?: IAccountingApprovalLevel.INext | null;
    }
    interface ISubmitted extends IAccounting.IApprovers {
        waiting_acceptance: boolean;
        warnings?: IWarning[];
    }
    interface IWarning {
        code: string;
        account_code: string;
        cards: string;
        balance: string;
        text: string;
    }
    interface IRow {
        id: string;
        voucher_no: string;
        shop_id: string;
        legal_entity_id: string;
        posting_date: string;
        document_date: string;
        branch_id: string | null;
        description: string | null;
        purpose: string;
        is_payroll: boolean;
        status: string;
        marks: string[];
        content_version: number;
        assignee_id: string | null;
        created_by: string;
        created_at: string;
        approved_by: string | null;
        posted_by: string | null;
        replaces_voucher_id: string | null;
        waiting_acceptance: boolean;
        posting_queue_id: string | null;
        original_period: string | null;
        not_posted: boolean;
        total: string | null;
        amount_hidden: boolean;
        self_posted: boolean;
        reject_reason: string | null;
    }
    interface IList extends IAccounting.IPage {
        rows: IRow[];
        counts: Record<string, number>;
    }
    interface ILine extends IAccounting.IMoney, IAccounting.IForeign {
        ledger_account_id: string;
        description: string | null;
        branch_id?: string | null;
        department_id: string | null;
        partner_uuid: string | null;
        dimensions?: Record<string, any> | null;
        amount_hidden: boolean;
        account_code: string | null;
        account_name: string | null;
    }
    interface IHistoryRow extends IAccounting.IHistoryRow {
        entry_kind: string;
        changed_fields: string[];
    }
    interface IDifference {
        place: 'header' | 'line' | 'debt_line' | 'invoice_line' | 'attachment';
        kind: 'changed' | 'added' | 'removed';
        ref: string;
        before: any;
        after: any;
        fields?: string[];
        changed_since_accepted: boolean;
        hidden: boolean;
    }
    interface IReplacementDifferences {
        rows: IDifference[];
        unchanged_count: number;
    }
    interface IDetail {
        id: string;
        shop_id: string;
        legal_entity_id: string;
        voucher_type: string;
        voucher_no: string;
        posting_date: string;
        document_date: string;
        branch_id: string | null;
        description: string | null;
        status: string;
        version: number;
        content_version: number;
        purpose: string;
        is_payroll: boolean;
        marks: string[];
        journal_entry_id: string | null;
        posting_queue_id: string | null;
        metadata: Record<string, any>;
        assignee_id: string | null;
        editors: string[];
        replaces_voucher_id: string | null;
        replacement_reason: string | null;
        waiting_acceptance: boolean;
        waiting_repost: boolean;
        created_by: string;
        created_at: string;
        submitted_by: string | null;
        submitted_at: string | null;
        approved_by: string | null;
        approved_at: string | null;
        rejected_by: string | null;
        rejected_at: string | null;
        reject_reason: string | null;
        posted_by: string | null;
        posted_at: string | null;
        cancelled_by: string | null;
        cancelled_at: string | null;
        cancel_reason: string | null;
        text_hidden: boolean;
        total: string | null;
        amount_hidden: boolean;
        copy_locked: boolean;
        self_posted: boolean;
        lines: ILine[];
        attachment_count: number;
        attachments: IAccounting.IAttachment[];
        journal_entry_no: string | null;
        reversal_entry: {
            id: string;
            entry_no: string;
        } | null;
        replaces_voucher_no: string | null;
        replaced_by: ISaved | null;
        waiting_row: {
            id: string;
            reason_code: string;
            reason_detail: string | null;
        } | null;
        replacement_diff: IReplacementDifferences | null;
        requests: IAccountingVoucherCorrection.ICorrection[];
        history: IHistoryRow[];
    }
    interface IPrint {
        header: IAccounting.IExportHeader;
        voucher: IDetail;
    }
}
