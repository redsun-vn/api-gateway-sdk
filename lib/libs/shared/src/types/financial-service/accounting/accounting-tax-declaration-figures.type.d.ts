import { IAccounting } from './accounting-common.type';
export declare namespace IAccountingTaxDeclarationFigures {
    interface ISummary {
        output_gross: string;
        output_reductions: string;
        output_net: string;
        input_goods: string;
        input_assets: string;
        input_deductible: string;
        input_non_deductible: string;
        carried_in: string;
        payable: string;
        carry_forward: string;
    }
    interface IIndicator {
        code: string;
        name: string;
        net_amount: string | null;
        tax_amount: string | null;
        is_heading: boolean;
        sales_groups: string[];
        purchase_groups: string[];
    }
    interface IInvoiceRef {
        id: string;
        number: string;
    }
    interface ISalesRow {
        invoice_id: string;
        number: string;
        invoice_date: string;
        buyer_name: string | null;
        buyer_tax_code: string | null;
        net_amount: string;
        tax_amount: string;
        notes: string[];
        adjusts: IInvoiceRef | null;
        replaces: IInvoiceRef | null;
    }
    interface ISalesGroup {
        code: string;
        tax_type: string;
        tax_rate: string | null;
        rows: ISalesRow[];
        net_amount: string;
        tax_amount: string;
    }
    interface IPurchaseRow {
        voucher_id: string;
        source?: 'purchase_invoice' | 'payable_handover';
        debt_id?: string | null;
        number: string;
        invoice_date: string;
        seller_name: string | null;
        seller_tax_code: string | null;
        net_amount: string;
        tax_amount: string;
        adjustment: string | null;
    }
    interface IPurchaseGroup {
        code: 'goods' | 'assets' | 'payment_adjustment';
        account_code: string | null;
        rows: IPurchaseRow[];
        net_amount: string;
        tax_amount: string;
    }
    interface ITotals {
        net_amount: string;
        tax_amount: string;
    }
    interface IFigures {
        summary: ISummary;
        form: {
            code: string;
            name: string;
            source: string;
        } | null;
        indicators: IIndicator[];
        sales: {
            groups: ISalesGroup[];
            total: ITotals;
        };
        purchases: {
            groups: IPurchaseGroup[];
            total: ITotals;
        } | null;
        deductible_ratio: string | null;
    }
    interface IInvoicesWithoutAmounts {
        count: number;
        invoices: IInvoiceRef[];
    }
    interface IChanged {
        payable_before: string;
        payable_after: string;
        carried_in_before?: string;
        carried_in_after?: string;
        stale_invoices: IInvoiceRef[];
        new_invoices: IInvoiceRef[];
        stale: boolean;
    }
    interface IReconciliationRow {
        item: 'output' | 'input_goods' | 'input_assets';
        ledger_account_id: string | null;
        account_code: string | null;
        by_declaration: string;
        by_ledger: string;
        difference: string;
        matched: boolean;
    }
    interface INamedDifference {
        kind: string;
        item: 'output' | 'input_goods' | 'input_assets';
        object_type: string;
        object_id: string | null;
        number: string | null;
        by_invoice: string;
        by_entry: string;
        difference: string;
        late_days: number | null;
        fix_at: string;
    }
    interface IReconciliation {
        unofficial: boolean;
        from: string;
        to: string;
        rows: IReconciliationRow[];
        differences: INamedDifference[];
        unexplained: string;
        matched: boolean;
    }
    interface IEntryLine extends IAccounting.IMoney {
        ledger_account_id: string;
        account_code: string | null;
        account_name: string | null;
        description: string | null;
    }
    interface IEntry {
        kind: 'preview' | 'posted' | 'reversed' | 'none';
        none_reason: string | null;
        entry_id: string | null;
        entry_no: string | null;
        posting_date: string | null;
        unofficial: boolean;
        lines: IEntryLine[];
        queue_row: {
            id: string;
            reason_code: string;
            reason?: string | null;
        } | null;
    }
}
