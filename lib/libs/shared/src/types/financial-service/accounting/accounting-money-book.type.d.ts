import { IAccounting } from './accounting-common.type';
import { IAccountingBook } from './accounting-book.type';
export declare namespace IAccountingMoneyBook {
    interface IQuery extends IAccountingBook.IRangeQuery {
        open_periods?: string;
        money_source?: string;
        shared?: string;
        side?: string;
        search?: string;
    }
    interface ISource {
        id: string;
        code: string;
        name: string;
        type: string;
        branch_id: string | null;
        is_till: boolean;
        active: boolean;
        currency: string;
        account_number: string | null;
        keeper_ids: string[];
        kept_by_me: boolean;
    }
    interface IFigures {
        opening: string | null;
        money_in: string | null;
        money_out: string | null;
        closing: string | null;
        foreign?: {
            opening: string | null;
            money_in: string | null;
            money_out: string | null;
            closing: string | null;
        } | null;
    }
    interface IWaiting {
        count: number;
        money_in: string | null;
        money_out: string | null;
    }
    interface IDifference {
        account_code: string;
        name: string;
        listed: string;
        ledger: string;
        difference: string;
    }
    interface IRow extends Omit<IAccountingBook.ILedgerRow, 'debit' | 'credit' | 'balance'> {
        money_in: string | null;
        money_out: string | null;
        balance: string | null;
        foreign_in?: string | null;
        foreign_out?: string | null;
        foreign_balance?: string | null;
        cash_type: string | null;
        at_counter: boolean;
    }
    interface IBook extends IFigures {
        from: string;
        to: string;
        provisional: boolean;
        regime_code?: string;
        source: ISource | null;
        differences: IDifference[] | null;
        waiting: IWaiting;
        sources?: Array<ISource & IFigures & {
            waiting: IWaiting;
        }>;
        rows?: IRow[];
        total?: number;
        page?: number;
        page_size?: number;
        has_running_balance?: boolean;
        filtered_total?: {
            money_in: string | null;
            money_out: string | null;
        } | null;
        can?: {
            count: boolean;
        };
    }
    interface IPrint {
        header: IAccounting.IExportHeader;
        book: IBook;
    }
    interface IDifferences extends IAccounting.IPage {
        accounts: IDifference[];
        sources: Array<{
            id: string;
            name: string;
            branch_id: string | null;
            active: boolean;
            account_code: string | null;
            balance: string;
        }>;
        rows: Array<{
            id: string;
            posting_date: string;
            journal_entry_id: string;
            entry_no: string;
            document_no: string | null;
            source_kind: string;
            source_id: string;
            voucher_type: string | null;
            account_code: string;
            description: string | null;
            money_in: string | null;
            money_out: string | null;
        }>;
        vouchers: Array<{
            id: string;
            voucher_no: string;
            type: string;
            posting_date: string;
            money_source_id: string | null;
            amount: string | null;
            booked: string | null;
        }>;
    }
}
