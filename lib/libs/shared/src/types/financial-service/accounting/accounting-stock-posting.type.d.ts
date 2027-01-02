import { IAccounting } from './accounting-common.type';
export declare namespace IAccountingStockPosting {
    type IDocumentType = 'goods_receipt' | 'stock_transfer' | 'stocktake' | 'stock_adjustment' | 'stock_destroy';
    type IStateCode = 'books_off' | 'pending' | 'waiting' | 'posted' | 'not_recorded';
    interface IManyQuery extends IAccounting.IScopeQuery {
        document_type: IDocumentType;
        documents: string;
    }
    interface IStates {
        rows: Array<{
            id: string;
            state: IStateCode;
        }>;
    }
    interface IQuery extends IAccounting.IScopeQuery {
        document_type: IDocumentType;
        document_id: string;
        branch_id: string;
    }
    interface IEntry {
        id: string;
        entry_no: string;
        posting_date: string;
        entry_part: string;
        amount: string | null;
        is_decrease?: boolean;
    }
    interface IWaiting {
        id: string;
        entry_part: string;
        reason_code: string;
        reason_name: string;
    }
    interface ICard {
        id: string;
        card_no: string;
        status: string;
        allocated_months: string[];
        waiting_run_no: string | null;
    }
    interface ICards {
        rows: ICard[];
    }
    interface IState {
        state: IStateCode;
        is_trial: boolean;
        ledger_start_date: string | null;
        entries: IEntry[];
        waiting: IWaiting[];
        vouchers?: IVoucher[];
        purchase_invoices?: IPurchaseInvoice[];
    }
    interface IVoucher {
        id: string;
        voucher_no: string;
        status: string;
        posting_date: string | null;
    }
    interface IPurchaseInvoice {
        id: string;
        voucher_no: string;
        invoice_no: string | null;
        status: string;
    }
}
