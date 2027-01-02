import { IAccounting } from './accounting-common.type';
export declare namespace IAccountingInventoryReconciliation {
    export interface IQuery extends IAccounting.IScopeQuery {
        period_id?: string;
        branch_id?: string;
    }
    export interface IListQuery extends IQuery {
        supplier?: string;
        overdue?: string;
        all_orders?: string;
        search?: string;
        sort?: string;
        direction?: string;
        page?: string;
        page_size?: string;
    }
    export interface IExportQuery extends IListQuery {
        part?: 'stock_value' | 'receipts' | 'in_transit' | 'orders';
    }
    export interface IItemQuery extends IQuery {
        side: 'stock' | 'ledger';
        place: string;
        warehouse_id?: string;
        hide_reversed?: string;
        page?: string;
        page_size?: string;
    }
    export type IStatus = 'mismatched' | 'offsetting' | 'pending' | 'matched';
    export interface IPeriod {
        id: string;
        period_code: string;
        state: string;
        start_date: string;
        end_date: string;
    }
    export interface IDocument {
        key: string;
        type: string;
        id: string;
        no: string;
        value: string | null;
        reason_code: string | null;
        reason: string | null;
        queue_id: string | null;
    }
    export interface IStocktake {
        key: string;
        type: string;
        id: string;
        no: string;
        value: string | null;
    }
    export interface IWarehouse {
        warehouse_id: string;
        name: string | null;
        place: string;
        quantity: string;
        value: string | null;
        quantity_value: string | null;
    }
    export interface IFigures {
        stock_value: string | null;
        ledger_value: string | null;
        difference: string | null;
        quantity_value: string | null;
        quantity_difference: string | null;
    }
    export interface IRow extends IFigures {
        place: string;
        name: string | null;
        status: IStatus;
        oversold: {
            documents: number;
            quantity: string;
        };
        documents: IDocument[];
        document_count: number;
        settled: string[];
        stocktakes: IStocktake[];
        warehouses: IWarehouse[];
        has_unbooked_transfers: boolean;
    }
    export interface IView {
        state: 'books_off' | 'no_stock' | 'not_compared' | 'ready';
        is_trial: boolean;
        is_backfilling: boolean;
        has_flagged_costs: boolean;
        period: IPeriod | null;
        as_of: string | null;
        computed_at: string | null;
        is_whole_entity: boolean;
        amounts_hidden: boolean;
        rows: IRow[];
        totals: IFigures | null;
        counts: {
            stock_value: number;
            receipts: number;
            overdue_receipts: number;
            in_transit: number;
            orders: number;
        };
    }
    export interface IRefreshed {
        outcome: 'refreshed' | 'nothing_to_compare' | 'unreachable';
    }
    interface ISums {
        value: string;
        left: string;
        ledger_balance: string | null;
        difference: string | null;
    }
    interface IOpenPurchase {
        id: string;
        code: string | null;
        day: string | null;
        branch_id: string | null;
        branch_name: string | null;
        partner_uuid: string | null;
        supplier_name: string | null;
        waited: number | null;
        value: string | null;
        done: string | null;
        left: string | null;
        is_overdue: boolean;
    }
    export interface IReceipt extends IOpenPurchase {
        supplier_id: string | null;
        charge_value?: string | null;
        charge_left?: string | null;
    }
    export interface IInvoice extends IOpenPurchase {
        invoice_no: string | null;
        invoice_symbol: string | null;
        supplier_tax_code: string | null;
    }
    interface IOpenPurchases<T> extends IAccounting.IPage {
        rows: T[];
        sums: ISums | null;
        suppliers: Array<{
            id: string;
            name: string | null;
        }>;
        wait_days: number;
    }
    export interface IReceipts extends IOpenPurchases<IReceipt> {
    }
    export interface IInvoices extends IOpenPurchases<IInvoice> {
    }
    export interface IOrder {
        id: string;
        code: string | null;
        branch_id: string | null;
        branch_name: string | null;
        status: 'both' | 'revenue_without_cost' | 'cost_without_revenue' | 'cost_only';
        day: string | null;
        revenue: string | null;
        cost: string | null;
        waited: number;
        queue_id: string | null;
    }
    export interface IOrders extends IAccounting.IPage {
        rows: IOrder[];
        has_revenue: boolean;
    }
    export interface IItem {
        id: string;
        kind: 'entry' | 'layer' | 'transfer';
        no: string | null;
        day: string;
        document_type: string | null;
        document_id: string | null;
        document_no: string | null;
        description: string | null;
        original_period_code: string | null;
        is_reversed: boolean;
        value: string | null;
    }
    export interface IItems extends IAccounting.IPage {
        rows: IItem[];
        figure: string | null;
        rest: string | null;
    }
    export interface IPrint {
        header: IAccounting.IExportHeader;
        view: IView;
        receipts: IReceipt[];
        invoices: IInvoice[];
    }
    export {};
}
