import { IAccounting } from './accounting-common.type';
import { IAccountingPrepaidExpense } from './accounting-prepaid-expense.type';
import { IAccountingVoucher } from './accounting-voucher.type';
export declare namespace IAccountingPurchaseInvoice {
    export type Kind = 'in_invoice' | 'in_refund' | 'no_vat_invoice';
    export type TaxKind = 'rate' | 'exempt' | 'not_declared';
    export interface IQuery extends IAccountingVoucher.IQuery {
        partner_uuid?: string;
        kind?: string;
        line_type?: string;
        pay?: string;
        match?: string;
        source?: string;
        import_batch?: string;
        view?: string;
        sort?: string;
        direction?: string;
    }
    export interface IMatchCreate {
        goods_receipt_id: string;
        goods_receipt_line_id: string;
        quantity: string;
        short_quantity?: string;
    }
    export interface IChargeCreate {
        goods_receipt_id: string;
        receipt_amount?: string | null;
    }
    export interface ILineCreate {
        line_type: 'goods' | 'service' | 'fixed_asset' | 'goods_charge';
        product_id?: string | null;
        variant_id?: string | null;
        uom_id?: string | null;
        name: string;
        unit_name?: string | null;
        quantity: string;
        unit_price: string;
        amount?: string;
        tax_kind: TaxKind;
        tax_rate?: string;
        tax_amount?: string;
        expense_account_id?: string | null;
        department_id?: string | null;
        cash_category_id?: string | null;
        dimensions?: Record<string, string>;
        asset_category_id?: string | null;
        asset_useful_months?: number | null;
        matches?: IMatchCreate[];
        charges?: IChargeCreate[];
    }
    export interface ICreate {
        kind: Kind;
        partner_uuid: string;
        seller_name?: string | null;
        seller_tax_code?: string | null;
        seller_address?: string | null;
        seller_id_no?: string | null;
        symbol?: string | null;
        number?: string | null;
        invoice_date: string;
        posting_date?: string;
        branch_id?: string | null;
        description?: string | null;
        payment_term_id?: string | null;
        payment_term_source?: 'purchase_order' | 'supplier' | 'manual' | null;
        payment_term_ref?: string | null;
        due_date?: string | null;
        original_voucher_id?: string | null;
        pays_now?: boolean;
        money_source_id?: string | null;
        voucher_no?: string;
        currency?: string | null;
        exchange_rate?: string | null;
        lines: ILineCreate[];
    }
    export interface IUpdate extends ICreate {
        content_version: number;
    }
    export interface IRow extends IAccountingVoucher.IRow {
        kind: string;
        partner_uuid: string;
        partner_name: string | null;
        seller_tax_code: string | null;
        symbol: string | null;
        number: string | null;
        invoice_date: string;
        posting_state: string;
        adjustment_status: string;
        entry_source: string;
        pays_now: boolean;
        match_status: string;
        currency?: string | null;
        foreign_total?: string | null;
        receipts: Array<{
            id: string;
            code: string | null;
        }>;
    }
    export interface IList extends IAccounting.IPage {
        rows: IRow[];
        counts: Record<string, number>;
        summary: {
            sum: string;
            excluded: number;
        };
    }
    export interface IMatch {
        id: string;
        goods_receipt_id: string;
        goods_receipt_line_id: string;
        code?: string | null;
        receipt_date?: string;
        warehouse_name?: string | null;
        quantity: string;
        net_amount: string;
        receipt_amount: string | null;
        difference: string | null;
        short_quantity: string;
        short_amount: string;
        added_later: boolean;
        from_short_quantity: string;
        from_short_amount: string;
        adjustment_sent: string | null;
        matched_on: string | null;
        journal_entry_id: string | null;
    }
    export interface ICharge {
        id: string;
        goods_receipt_id: string;
        code?: string | null;
        receipt_date?: string;
        warehouse_name?: string | null;
        net_amount: string;
        receipt_amount: string | null;
        difference: string | null;
        adjustment_sent: string | null;
    }
    export interface ILine {
        id: string;
        line_type: string;
        product_id: string | null;
        variant_id: string | null;
        uom_id: string | null;
        name: string;
        unit_name: string | null;
        quantity: string;
        unit_price: string;
        amount: string;
        tax_kind: string;
        tax_rate: string;
        tax_amount: string;
        foreign_unit_price?: string | null;
        foreign_amount?: string | null;
        foreign_tax_amount?: string | null;
        expense_account_id: string | null;
        expense_account_code: string | null;
        expense_account_name: string | null;
        department_id: string | null;
        cash_category_id: string | null;
        dimensions: Record<string, string>;
        asset_category_id?: string | null;
        asset_useful_months?: number | null;
        fixed_asset?: {
            id: string;
            code: string;
            status: string;
        } | null;
        open_quantity: string;
        matches: IMatch[];
        charges?: ICharge[];
    }
    interface ILinked {
        id: string;
        voucher_no: string | null;
    }
    export interface IInvoice {
        invoice_id: string;
        kind: string;
        partner_uuid: string;
        seller_name: string | null;
        seller_tax_code: string | null;
        seller_address: string | null;
        seller_id_no: string | null;
        symbol: string | null;
        number: string | null;
        invoice_date: string;
        payment_term_id: string | null;
        payment_term_source: string | null;
        payment_term_ref: string | null;
        due_date: string | null;
        original_voucher_id: string | null;
        entry_source: string;
        original_file_id: string | null;
        original_file_name: string | null;
        stated_total: string | null;
        pays_now: boolean;
        money_source_id: string | null;
        amount_untaxed: string;
        amount_tax: string;
        amount_total: string;
        currency?: string | null;
        exchange_rate?: string | null;
        foreign_untaxed?: string | null;
        foreign_tax?: string | null;
        foreign_total?: string | null;
        foreign_remaining?: string | null;
        prepaid_foreign?: string | null;
        prepaid_amount?: string | null;
        posting_state: string;
        adjustment_status: string;
        adjustment_confirmed_by: string | null;
        adjustment_confirmed_at: string | null;
        payment_voucher_id: string | null;
        cost_hidden: boolean;
        match_status: string;
        lines: ILine[];
        debt_id: string | null;
        remaining: string | null;
        paid_by?: Array<{
            voucher_no: string | null;
            amount: string;
        }>;
        payment_voucher: (ILinked & {
            status: string | null;
        }) | null;
        original: (ILinked & {
            number: string | null;
        }) | null;
        refunds: Array<ILinked & {
            status: string;
            total: string;
        }>;
        blocked: string | null;
        prepaid_cards?: IAccountingPrepaidExpense.ISourceCard[];
        journal_entries?: IBookedEntry[];
    }
    export interface IBookedEntry {
        id: string;
        entry_no: string;
        posting_date: string;
        business_type: string;
        description: string | null;
        reverses_entry_id: string | null;
        amount_hidden: boolean;
        total: string | null;
        lines: Array<{
            currency?: string | null;
            foreign_amount?: string | null;
            exchange_rate?: string | null;
            ledger_account_id: string;
            account_code?: string;
            account_name?: string;
            partner_uuid: string | null;
            description: string | null;
            branch_id: string | null;
            department_id: string | null;
            debit: string | null;
            credit: string | null;
            amount_hidden: boolean;
        }>;
    }
    export interface IDetail extends IAccountingVoucher.IDetail {
        invoice: IInvoice;
    }
    export interface IPrint {
        header: IAccounting.IExportHeader;
        voucher: IDetail;
    }
    export interface IFormQuery extends IAccounting.IScopeQuery {
        partner_uuid: string;
        except?: string;
        original_voucher_id?: string;
        number?: string;
        invoice_date?: string;
        posting_date?: string;
        search?: string;
        receipt_id?: string;
    }
    export interface IChargeQuery extends IAccounting.IScopeQuery {
        except?: string;
        search?: string;
        receipt_id?: string;
    }
    export interface IOpenCharge {
        goods_receipt_id: string;
        code: string | null;
        receipt_date: string;
        branch_id: string | null;
        supplier_name: string | null;
        purchase_order_code: string | null;
        warehouse_name: string | null;
        charge_value: string | null;
        open_amount: string | null;
        cost_hidden: boolean;
    }
    export interface IReceipt {
        goods_receipt_id: string;
        code: string | null;
        receipt_date: string;
        branch_id: string | null;
        warehouse_name: string | null;
        supplier_invoice_no: string | null;
        purchase_order_code: string | null;
        suggested: boolean;
        cost_hidden: boolean;
        lines: Array<{
            goods_receipt_line_id: string;
            variant_id: string | null;
            item_name: string | null;
            quantity: string;
            open_quantity: string;
            missing_quantity: string;
            unit_price: string | null;
            value: string | null;
        }>;
    }
    export interface IOriginal {
        id: string;
        voucher_no: string;
        symbol: string | null;
        number: string | null;
        invoice_date: string;
        branch_id: string | null;
        total: string;
        open: string;
        currency?: string | null;
        exchange_rate?: string | null;
        foreign_total?: string | null;
        foreign_open?: string | null;
    }
    export interface ISuggestions {
        lines: Array<{
            name: string;
            line_type: string;
            product_id: string | null;
            variant_id: string | null;
            uom_id: string | null;
            expense_account_id: string | null;
            department_id: string | null;
            cash_category_id: string | null;
            dimensions: Record<string, string>;
            voucher_no: string;
        }>;
        term: {
            payment_term_id: string | null;
            source: string | null;
            ref: string | null;
        };
    }
    export interface ISame {
        found: {
            id: string;
            voucher_no: string;
            status: string;
        } | null;
        same_day_total: string;
        cash_tax_limit?: string | null;
    }
    export interface IMatchReceipts {
        content_version?: number;
        posting_date?: string;
        matches: Array<{
            line_no: number;
            goods_receipt_id: string;
            goods_receipt_line_id: string;
            quantity: string;
        }>;
    }
    export interface IConfirmAdjustment {
        content_version?: number;
    }
    export interface IImportSupport {
        country_code: string;
        forms: string[];
        unsupported_forms: string[];
        versions: string[];
        currencies: string[];
        extensions: string[];
        corrections: boolean;
        max_files: number;
        max_bytes: number;
    }
    export interface IImportQuery extends IAccounting.IScopeQuery {
        batch: string;
        branch_id?: string;
    }
    export interface IImported {
        result: string;
        file_name: string;
        number?: string;
        symbol?: string | null;
        invoice_date?: string;
        seller?: {
            name: string | null;
            tax_code: string | null;
            address?: string | null;
        };
        total?: string;
        voucher_id?: string;
        voucher_no?: string;
        details?: Record<string, any>;
        warnings?: Array<{
            code: string;
            difference?: string;
            rates?: string[];
            found?: string[];
        }>;
    }
    export {};
}
