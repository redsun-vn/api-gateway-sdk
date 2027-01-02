import { IAccounting } from './accounting-common.type';
import { IAccountingMoneyBook } from './accounting-money-book.type';
export declare namespace IAccountingCashCount {
    export interface IFigureQuery extends IAccounting.IScopeQuery {
        money_source: string;
        at?: string;
    }
    export interface IQuery extends IAccounting.IPageQuery {
        money_source: string;
    }
    export interface IMember {
        role: 'keeper' | 'accountant' | 'chair' | 'member' | 'witness';
        staff_id: string | null;
        name: string | null;
    }
    export interface ICreate {
        money_source_id: string;
        counted_at?: string | null;
        members: Array<Pick<IMember, 'role'> & Partial<IMember>>;
        lines: Array<{
            denomination: string;
            quantity: number;
        }>;
        reason?: string | null;
        recommendation?: string | null;
        expected_amount?: string;
    }
    export interface IForeign {
        currency: string;
        rate: string | null;
        opening: string;
        money_in: string;
        money_out: string;
        book_balance: string;
        not_posted_amount: string;
        expected_amount: string;
        counted_amount?: string;
        difference?: string;
    }
    export interface IMoment {
        period_code: string;
        opening: string | null;
        money_in: string | null;
        money_out: string | null;
        movement_count: number;
        movements: Array<{
            journal_entry_id: string;
            document_no: string | null;
            source_kind: string;
            source_id: string;
            amount: string | null;
            foreign_amount?: string | null;
        }>;
        not_posted: IAccountingMoneyBook.IWaiting;
        foreign?: IForeign;
    }
    interface IExpected {
        counted_at: string;
        count_date: string;
        book_balance: string;
        not_posted_amount: string;
        expected_amount: string;
        detail: IMoment;
    }
    export interface IFigures extends IExpected {
        source: IAccountingMoneyBook.ISource;
        denominations?: string[];
        is_alone: boolean;
    }
    export interface ISettlement {
        id: string;
        state: string;
        close_pending: boolean;
        voucher: {
            id: string;
            voucher_no: string;
            kind: string;
            status: string;
        } | null;
        closed_by: string | null;
        close_reason: string | null;
    }
    export interface IRow {
        id: string;
        count_no: string;
        counted_at: string;
        counted_amount: string;
        difference: string;
        foreign?: {
            currency: string;
            counted_amount: string;
            difference: string;
        };
        created_by: string | null;
        queue: ISettlement | null;
    }
    export interface IList extends IAccounting.IPage {
        rows: IRow[];
    }
    export interface IDetail extends IExpected {
        id: string;
        legal_entity_id: string;
        branch_id: string | null;
        count_no: string;
        kind: string;
        shift_id: string | null;
        money_source_id: string | null;
        counted_amount: string;
        difference: string;
        reason: string | null;
        recommendation: string | null;
        created_by: string | null;
        created_at: string;
        posting_queue_id: string | null;
        journal_entry_id: string | null;
        source: {
            id: string;
            code: string;
            name: string;
            branch_id: string | null;
            currency: string;
        } | null;
        lines: Array<{
            denomination: string;
            quantity: number;
            amount: string;
        }>;
        members: IMember[];
        header: IAccounting.IExportHeader;
        regime_code: string;
        queue: ISettlement | null;
        can_adjust: boolean;
        adjust_lock: string | null;
        adjustment: {
            type: string;
            posting_queue_id: string;
            posting_date: string;
            money_source_id: string;
            branch_id: string | null;
            category_card_id: string | null;
            amount: string;
            currency?: string;
            foreign_amount?: string;
            description: string;
        } | null;
    }
    export {};
}
