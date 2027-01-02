import { IAccountingApprovalLevel } from './accounting-approval-level.type';
import { IAccounting } from './accounting-common.type';
import { IAccountingOpenItem } from './accounting-open-item.type';
import { IAccountingPayrollPayment } from './accounting-payroll-payment.type';
import { IAccountingPrepaidExpense } from './accounting-prepaid-expense.type';
import { IAccountingVoucherCorrection } from './accounting-voucher-correction.type';
import { IAccountingVoucher } from './accounting-voucher.type';
export declare namespace IAccountingCashVoucher {
    interface IQuery extends IAccounting.IPageQuery {
        type?: string;
        status?: string;
        branch_id?: string;
        from?: string;
        to?: string;
        search?: string;
        money_source_id?: string;
        category_card_id?: string;
        partner_uuid?: string;
        origin?: string;
        department_id?: string;
        mark?: string;
        mine?: string;
        not_posted?: string;
        replacement?: string;
        approval_reason?: string;
        to_confirm?: string;
        no_confirmer?: string;
    }
    interface IObligationPart {
        kind: string;
        amount: string;
    }
    interface ILineCreate {
        category_card_id?: string | null;
        amount?: string | null;
        foreign_amount?: string | null;
        description?: string | null;
        department_id?: string | null;
        instrument_term?: string | null;
        obligations?: IObligationPart[];
        fixed_asset_id?: string | null;
        sales_invoice_id?: string | null;
        related_voucher_id?: string | null;
        dimensions?: Record<string, string>;
    }
    interface ICreate {
        type: 'receipt' | 'payment';
        posting_date: string;
        branch_id: string;
        money_source_id?: string | null;
        destination_source_id?: string | null;
        payment_method_id?: string | null;
        partner_group?: string | null;
        partner_id?: string | null;
        partner_uuid?: string | null;
        partner_name?: string | null;
        name?: string | null;
        note?: string | null;
        voucher_no?: string;
        currency?: string | null;
        exchange_rate?: string | null;
        lines: ILineCreate[];
        debt_lines?: IAccountingOpenItem.ILineCreate[];
        refund_unlisted?: boolean;
        posting_queue_id?: string | null;
        apply?: boolean;
    }
    interface IUpdate extends Omit<ICreate, 'type'> {
        content_version: number;
        keep_cash?: boolean;
    }
    interface ISaved {
        id: string;
        voucher_no: string;
        document_status: string;
        posting_state: string;
        content_version: number;
        next_approval?: IAccountingApprovalLevel.INext | null;
    }
    interface ISubmitted extends IAccounting.IApprovers {
        status: string;
        waiting_acceptance: boolean;
        reason: string | null;
    }
    interface IApprove extends IAccounting.INote {
        content_version: number;
    }
    interface IConfirm extends IAccounting.INote {
        posting_date?: string;
    }
    interface IConfirmMany {
        ids: string[];
        posting_date?: string;
    }
    interface IConfirmed {
        results: Array<{
            id: string;
            ok: boolean;
            document_status?: string;
            posting_state?: string;
            message?: string;
        }>;
    }
    interface IRow {
        id: string;
        type: string;
        voucher_no: string;
        name: string | null;
        note: string | null;
        posting_date: string;
        branch_id: string | null;
        money_source_id: string | null;
        money_source_name: string | null;
        payment_method_id: string | null;
        partner_group: string | null;
        partner_id: string | null;
        partner_uuid: string | null;
        partner_name: string | null;
        category_card_id: string | null;
        category_name: string | null;
        line_count: number;
        amount: string;
        currency: string;
        foreign_amount?: string | null;
        exchange_rate?: string | null;
        document_status: string;
        posting_state: string;
        data_origin: string;
        source_kind: string | null;
        target: string | null;
        target_id: string | null;
        marks: string[];
        content_version: number;
        assignee_id: string | null;
        created_by: string | null;
        created_at: string;
        replaces_voucher_id: string | null;
        waiting_acceptance: boolean;
        reject_reason: string | null;
        not_posted: boolean;
        approval_reason: string | null;
        payroll_view?: string | null;
    }
    interface IList extends IAccounting.IPage {
        rows: IRow[];
        amount: string;
        counts: Record<string, number>;
        payroll_groups?: IAccountingPayrollPayment.IGroup[];
        payroll_viewers?: string[];
    }
    interface ILine {
        category_card_id: string | null;
        category_name: string | null;
        category_purpose: string | null;
        description: string | null;
        amount: string;
        foreign_amount?: string | null;
        department_id: string | null;
        instrument_term: string | null;
        obligations?: IObligationPart[];
        fixed_asset_id: string | null;
        fixed_asset_code?: string | null;
        fixed_asset_name?: string | null;
        sales_invoice_id?: string | null;
        sales_invoice_no?: string | null;
        related_voucher_id: string | null;
        related_voucher_no: string | null;
        dimensions?: Record<string, any> | null;
    }
    interface IEarlier {
        id: string;
        voucher_no: string;
        posting_date: string;
        amount: string;
        document_status: string;
    }
    interface IRequest extends IAccountingVoucherCorrection.ICorrection {
        approval_reason: string | null;
        threshold: string | null;
        window_days: number | null;
        total: string | null;
        earlier: IEarlier[];
    }
    interface ISourceDocument {
        kind: 'order' | 'deposit';
        id: string;
        code: string | null;
    }
    interface IStatementLine {
        id: string;
        statement_id: string;
        reference: string | null;
        transaction_date: string;
        imported_by: string;
        made_from_line: boolean;
        imported_by_me: boolean;
    }
    interface IReducedAllocation {
        debts: Array<{
            debt_id: string;
            item_no: string | null;
            available: string;
            allocated: string;
        }>;
        applied: string;
        excess: string;
    }
    interface ICashTaxLoss {
        voucher_id: string | null;
        invoice_id: string;
        invoice_no: string;
        invoice_date: string;
        supplier_name: string | null;
        total: string;
        tax: string;
        same_day_total: string;
        limit: string;
    }
    interface IMovedAllocation {
        invoice_id: string;
        invoice_no: string;
        moved_to: {
            id: string;
            number: string;
        } | null;
        prepaid: string;
    }
    interface IDetail {
        id: string;
        shop_id: string;
        legal_entity_id: string;
        type: string;
        document_type: string | null;
        voucher_no: string;
        book_no: string;
        name: string | null;
        note: string | null;
        posting_date: string;
        branch_id: string | null;
        money_source_id: string | null;
        money_source: {
            id: string;
            name: string;
            type: string;
            active: boolean;
        } | null;
        destination_source_id?: string | null;
        destination_source?: {
            id: string;
            name: string;
            type: string;
            active: boolean;
        } | null;
        payment_method_id: string | null;
        partner_group: string | null;
        partner_id: string | null;
        partner_uuid: string | null;
        partner_name: string | null;
        amount: string | null;
        currency: string;
        foreign_amount?: string | null;
        exchange_rate?: string | null;
        exchange_difference?: string | null;
        document_status: string;
        status: string;
        posting_state: string;
        not_posted: boolean;
        ledger_state: string | null;
        journal_entry_id: string | null;
        journal_entry_no: string | null;
        reversal_entry: {
            id: string;
            entry_no: string;
        } | null;
        data_origin: string;
        source_verification: string;
        source_kind: string | null;
        source_ref: string | null;
        target: string | null;
        target_id: string | null;
        content_version: number;
        marks: string[];
        editors: string[];
        assignee_id: string | null;
        created_by: string | null;
        created_at: string;
        department_id: string | null;
        responsible_id: string | null;
        submitted_by: string | null;
        submitted_at: string | null;
        approved_by: string | null;
        approved_at: string | null;
        rejected_by: string | null;
        rejected_at: string | null;
        reject_reason: string | null;
        cash_confirmed_by: string | null;
        cash_confirmed_at: string | null;
        cash_confirm_note: string | null;
        cancelled_by: string | null;
        cancelled_at: string | null;
        cancel_reason: string | null;
        replaces_voucher_id: string | null;
        replaces_voucher_no: string | null;
        replacement_reason: string | null;
        waiting_acceptance: boolean;
        deposit_id?: string | null;
        verified_by?: string | null;
        verified_at?: string | null;
        verify_note?: string | null;
        not_accepted_by?: string | null;
        not_accepted_at?: string | null;
        not_accept_reason?: string | null;
        source_document?: ISourceDocument | null;
        source_invoice?: {
            id: string;
            number: string;
            created_by: string | null;
        } | null;
        moved_allocations?: IMovedAllocation[];
        cash_tax_losses?: ICashTaxLoss[];
        shift_ref?: string | null;
        refund_unlisted?: boolean;
        debt_lines?: IAccountingOpenItem.INamedLine[];
        advance_invoice_due?: string | null;
        posting_queue_id?: string | null;
        settles?: {
            id: string;
            status: string;
            cash_count_id: string | null;
            count_no: string | null;
        } | null;
        replaced_by: {
            id: string;
            voucher_no: string;
            document_status: string;
            content_version: number;
        } | null;
        used_by: string[];
        prepaid_cards?: IAccountingPrepaidExpense.ISourceCard[];
        waiting_row: {
            id: string;
            reason_code: string;
            reason_detail: string | null;
        } | null;
        lines: ILine[];
        attachments: IAccounting.IAttachment[];
        attachment_count?: number;
        payroll?: IAccountingPayrollPayment.IPayment | null;
        payroll_view?: string | null;
        payroll_viewers?: string[];
        confirmers: {
            allowed: string[];
            keepers: string[];
        } | null;
        statement_line?: IStatementLine | null;
        reduced_allocation?: IReducedAllocation | null;
        replacement_diff: IAccountingVoucher.IReplacementDifferences | null;
        requests: IRequest[];
        history: IAccountingVoucher.IHistoryRow[];
    }
    interface IPrint {
        header: IAccounting.IExportHeader;
        voucher: IDetail;
    }
    interface IHintQuery extends IAccounting.IScopeQuery {
        type?: string;
        branch_id?: string;
        voucher_id?: string;
        posting_date?: string;
        amount?: string;
        currency?: string;
        money_source_id?: string;
        partner_group?: string;
        partner_id?: string;
        partner_uuid?: string;
        partner_name?: string;
        purpose?: string;
        obligation_purposes?: string;
        paid_debt_ids?: string;
        paid_by_voucher_ids?: string;
    }
    interface IOpenItem extends IAccountingOpenItem.IItem {
        early_discount?: string | null;
    }
    interface IObligation {
        kind: string;
        account_code: string | null;
        account_name: string | null;
        outstanding: string | null;
        is_hidden: boolean;
    }
    interface IHints {
        route: {
            gate: string;
            approval_required: boolean;
            reason: string | null;
            threshold: string | null;
            window_days: number | null;
            total: string | null;
            earlier: IEarlier[];
        };
        refundable: Array<{
            id: string;
            voucher_no: string;
            posting_date: string;
            amount: string;
            remaining: string;
            used_by: string[];
            money_source_id?: string | null;
            destination_source_id?: string | null;
        }>;
        source_balance: string | null;
        source_foreign_balance?: string | null;
        source_book_rate?: string | null;
        open_items?: IOpenItem[];
        other_currencies?: string[];
        obligations?: IObligation[];
        cash_tax_losses?: ICashTaxLoss[];
    }
}
