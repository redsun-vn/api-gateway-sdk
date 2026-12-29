import { IAccounting } from './accounting-common.type';
export declare namespace IAccountingStockPosting {
    interface IQuery extends IAccounting.IScopeQuery {
        document_type: 'goods_receipt' | 'stock_transfer' | 'stocktake' | 'stock_adjustment' | 'stock_destroy';
        document_id: string;
        branch_id: string;
    }
    interface IEntry {
        id: string;
        entry_no: string;
        posting_date: string;
        entry_part: string;
        amount: string | null;
    }
    interface IWaiting {
        id: string;
        entry_part: string;
        reason_code: string;
        reason_name: string;
    }
    interface IState {
        state: 'books_off' | 'pending' | 'waiting' | 'posted' | 'not_recorded';
        is_trial: boolean;
        ledger_start_date: string | null;
        entries: IEntry[];
        waiting: IWaiting[];
    }
}
