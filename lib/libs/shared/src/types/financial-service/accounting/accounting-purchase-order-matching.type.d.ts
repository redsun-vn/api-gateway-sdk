import { IAccounting } from './accounting-common.type';
import { IAccountingSetup } from './accounting-setup.type';
export declare namespace IAccountingPurchaseOrderMatching {
    export interface IQuery extends IAccounting.IScopeQuery {
        as_of?: string;
        supplier?: string;
        branch_id?: string;
        warehouse_id?: string;
        search?: string;
    }
    export interface IListQuery extends IQuery {
        sort?: string;
        direction?: string;
        page?: string;
        page_size?: string;
    }
    export type ITab = 'received' | 'invoiced';
    export interface IExportQuery extends IQuery {
        tab: ITab;
    }
    export interface IEntryQuery extends IAccounting.IScopeQuery {
        goods_receipt_id: string;
        as_of?: string;
    }
    interface IChoice {
        id: string;
        name: string | null;
    }
    export interface IUnattached {
        amount: string;
        ledger_balance: string;
        ledger_account_id: string | null;
        account_code: string | null;
    }
    export interface IView {
        as_of: string;
        state: 'books_off' | 'before_start' | 'ready';
        is_trial: boolean;
        ledger_start_date: string | null;
        payable_source: IAccountingSetup.IPayableSourceCode;
        can_see_receipts: boolean;
        received: {
            count: number;
            left: string;
            charge_left?: string;
        } | null;
        invoiced: {
            count: number;
            value: string;
        };
        unattached: IUnattached | null;
        unpriced: {
            count: number;
            codes: string[];
        };
        suppliers: IChoice[];
        branches: IChoice[];
        warehouses: IChoice[];
    }
    interface IChargePart {
        charge_value?: string;
        charge_left?: string;
    }
    export interface IReceipt extends IChargePart {
        id: string;
        code: string | null;
        day: string;
        branch_id: string | null;
        branch_name: string | null;
        warehouse_id: string | null;
        warehouse_name: string | null;
        partner_uuid: string | null;
        supplier_name: string | null;
        purchase_order_code: string | null;
        value: string;
        invoiced: string;
        left: string;
        waited: number;
    }
    export interface IReceipts extends IAccounting.IPage {
        rows: IReceipt[];
        sums: {
            value: string;
            invoiced: string;
            left: string;
        } & IChargePart;
    }
    export interface IInvoice {
        id: string;
        code: string | null;
        invoice_no: string | null;
        invoice_symbol: string | null;
        day: string;
        partner_uuid: string | null;
        supplier_name: string | null;
        value: string;
        status: string;
        waited: number;
    }
    export interface IInvoices extends IAccounting.IPage {
        rows: IInvoice[];
        sums: {
            value: string;
        };
    }
    export interface IEntryLine extends IAccounting.IMoney {
        account_code: string;
        account_name: string | null;
    }
    export interface IEntry {
        id: string;
        no: string;
        day: string;
        description: string | null;
        lines: IEntryLine[];
    }
    export interface IRecognised {
        kind: 'purchase_invoice' | 'payable_handover';
        id: string;
        code: string | null;
        invoice_no: string | null;
        day: string | null;
        amount: string;
        charge_amount?: string;
        journal_entry_id: string | null;
        entry_no: string | null;
    }
    export interface IEntries {
        receipt: {
            id: string;
            code: string | null;
            day: string;
            left: string;
        } & IChargePart;
        is_trial: boolean;
        account_code: string | null;
        entries: IEntry[];
        invoices: IRecognised[];
    }
    export {};
}
