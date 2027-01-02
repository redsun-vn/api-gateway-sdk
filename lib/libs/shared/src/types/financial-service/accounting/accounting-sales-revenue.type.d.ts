import { IAccounting } from './accounting-common.type';
import { IAccountingBook } from './accounting-book.type';
export declare namespace IAccountingSalesRevenue {
    export type Tab = 'order_without_invoice' | 'invoice_without_order' | 'tax_mismatch' | 'revenue_cost' | 'total_mismatch';
    export type ServiceInvoicingKind = 'service' | 'service_periodic' | 'service_acceptance';
    export interface IServiceTerm {
        product_id: string;
        product_name: string | null;
        kind: ServiceInvoicingKind;
    }
    export interface IServiceInvoicing {
        default_kind: ServiceInvoicingKind;
        services: IServiceTerm[];
    }
    export interface IServiceInvoicingDetail extends IServiceInvoicing {
        legal_entity_id: string;
        periodic_due_day: number;
        can_update: boolean;
    }
    export interface IOrderQuery extends IAccounting.IPageQuery {
        search?: string;
        from?: string;
        to?: string;
        branch_id?: string;
        order_id?: string;
        without_invoice?: string;
    }
    export interface IOrder {
        order_id: string;
        order_code: string | null;
        branch_id: string;
        branch_name: string | null;
        recognized_on: string;
        financial_version: number;
        partner_uuid: string | null;
        partner_name: string | null;
        partner_tax_code: string | null;
        net_amount: string | null;
        tax_amount: string | null;
        total_amount: string | null;
        entry_id: string | null;
        entry_no: string | null;
        invoices: Array<{
            id: string;
            symbol: string | null;
            invoice_no: string;
        }>;
    }
    export interface IOrderList extends IAccounting.IPage {
        rows: IOrder[];
    }
    export interface IQuery extends IAccountingBook.IRangeQuery {
        tab?: Tab;
        search?: string;
        only_mismatched?: string;
        only_overdue?: string;
        sort?: string;
        direction?: 'asc' | 'desc';
    }
    interface IRowBase {
        branch_id: string | null;
        branch_name: string | null;
    }
    interface IOrderRow extends IRowBase {
        order_id: string;
        order_code: string | null;
        entry_id: string | null;
    }
    export type DeadlineKind = 'goods' | 'service' | 'service_periodic' | 'service_acceptance' | 'export';
    export interface IOrderWithoutInvoice extends IOrderRow {
        completed_on: string | null;
        partner_name: string | null;
        net_amount: string;
        tax_amount: string;
        invoice_state: string | null;
        deadline: {
            kind: DeadlineKind;
            starts_on: string;
            due_on: string;
            because: 'delivery' | 'completion' | 'payment';
        };
        days_late: number;
        is_overdue: boolean;
    }
    export interface IInvoiceWithoutOrder extends IRowBase {
        invoice_id: string;
        form_symbol: string | null;
        symbol: string | null;
        invoice_no: string;
        issued_on: string;
        buyer_name: string | null;
        buyer_tax_code: string | null;
        net_amount: string;
        tax_amount: string;
    }
    export interface ITaxMismatch extends IOrderRow {
        invoices: Array<{
            id: string;
            symbol: string | null;
            invoice_no: string;
            issued_on: string;
        }>;
        issued_on: string;
        invoice_tax: string;
        ledger_tax: string;
        difference: string;
        total_difference: string | null;
    }
    export interface IRevenueCost extends IOrderRow {
        completed_on: string;
        net_revenue: string;
        cost?: string;
        gross_profit?: string;
        cost_status: 'matched' | 'revenue_without_cost' | 'cost_without_revenue';
        queue_id: string | null;
    }
    export interface ITotalMismatch extends IOrderRow {
        financial_version: number;
        checked_on: string;
        order_total: string;
        ledger_total: string;
        difference: string;
        queue_id: string | null;
    }
    export interface IReconciliation extends IAccounting.IPage {
        state: 'books_off' | 'before_start' | 'ready';
        is_trial: boolean;
        ledger_start_date: string | null;
        from: string | null;
        to: string | null;
        is_locked: boolean;
        partial: boolean;
        sees_cost: boolean;
        invoice_states_known: boolean;
        checked_at: string | null;
        is_check_pending: boolean;
        cards: {
            order_without_invoice: {
                count: number;
                amount: string;
            };
            invoice_without_order: {
                count: number;
                amount: string;
            };
            tax_mismatch: {
                count: number;
                amount: string;
            };
            revenue_cost: {
                count: number;
            };
            total_mismatch: {
                count: number;
            };
        };
        tab: Tab;
        orders_without_invoice?: IOrderWithoutInvoice[];
        invoices_without_order?: IInvoiceWithoutOrder[];
        tax_mismatches?: ITaxMismatch[];
        revenue_costs?: IRevenueCost[];
        total_mismatches?: ITotalMismatch[];
        sums: {
            net_amount?: string;
            tax_amount?: string;
            invoice_tax?: string;
            ledger_tax?: string;
            difference?: string;
            net_revenue?: string;
            cost?: string;
            gross_profit?: string;
            order_total?: string;
            ledger_total?: string;
        };
    }
    export {};
}
