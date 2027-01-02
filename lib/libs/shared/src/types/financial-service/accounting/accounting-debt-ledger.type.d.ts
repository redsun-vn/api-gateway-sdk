import { IAccounting } from './accounting-common.type';
import { IAccountingBook } from './accounting-book.type';
import { IAccountingOpenItem } from './accounting-open-item.type';
export declare namespace IAccountingDebtLedger {
    interface IQuery extends IAccountingBook.IRangeQuery {
        side?: 'receivable' | 'payable';
        partner?: string;
        scope?: string;
        q?: string;
        assignee?: string;
        has_balance?: string;
        has_movement?: string;
        hide_settled_days?: string;
        walk_in?: string;
    }
    interface ISummaryRow extends IAccountingBook.IBalances {
        foreign?: IAccounting.IForeignBalances[];
        partner_uuid: string;
        partner: IAccountingOpenItem.IPartner | null;
        assignee_id: string | null;
    }
    interface ICheck {
        account: {
            account_code: string;
            name: string;
        };
        is_mine: boolean;
        open_debts: string;
        table?: IAccounting.IMoney;
        difference?: string;
        outstanding?: string;
        advance?: string;
        awaiting_invoice?: string | null;
        partial?: boolean;
    }
    interface ISummary extends IAccounting.IPage {
        from: string;
        to: string;
        partial: boolean;
        regime_code?: string;
        rows: ISummaryRow[];
        walk_in?: IAccountingBook.IBalances | null;
        sum: IAccountingBook.IBalances;
        partners_unavailable: boolean;
        nothing_assigned: boolean;
        check: ICheck | null;
        pending: number;
    }
    interface INotes {
        kind: string | null;
        applied_to: Array<{
            debt_id: string;
            debt_no: string | null;
            amount: string;
        }>;
        unapplied: {
            advance_id: string;
            amount: string;
        } | null;
        released: string | null;
        return_not_refunded?: string | null;
    }
    interface IPartnerRow extends IAccountingBook.ILedgerRow {
        notes: INotes | null;
    }
    interface IPartnerBook extends IAccountingBook.IBalances, IAccounting.IPage {
        from: string;
        to: string;
        partial: boolean;
        regime_code?: string;
        partner_uuid: string;
        partner: IAccountingOpenItem.IPartner | null;
        assignee_id: string | null;
        account: {
            account_code: string;
            name: string;
        };
        has_running_balance: boolean;
        foreign?: IAccounting.IForeignBalances[];
        rows: IPartnerRow[];
        can: {
            confirm: boolean;
        };
        out_of_scope: boolean;
    }
    interface IPrint {
        header: IAccounting.IExportHeader;
        books: IPartnerBook[];
    }
    interface IDifferences extends IAccounting.IPage {
        rows: Array<IAccounting.IMoney & {
            id: string;
            posting_date: string;
            journal_entry_id: string;
            entry_no: string;
            document_no: string | null;
            source_kind: string;
            source_id: string;
            voucher_type: string | null;
            description: string | null;
        }>;
        debit: string | null;
        credit: string | null;
    }
    interface ILetterCreate {
        side: 'receivable' | 'payable';
        partner_uuid: string;
        as_of?: string;
        reply_days?: number;
    }
    interface ILetter {
        id: string;
        letter_no: number;
        as_of: string;
        reply_by: string;
        issued_at: string;
        side: string;
        partner_uuid: string;
        partner: IAccountingOpenItem.IPartner | null;
        debit: string;
        credit: string;
        awaiting_invoice: string | null;
        header: IAccounting.IExportHeader;
    }
}
