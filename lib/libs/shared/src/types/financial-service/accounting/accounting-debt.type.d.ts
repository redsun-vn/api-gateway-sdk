import { IAccounting } from './accounting-common.type';
import { IAccountingOpenItem } from './accounting-open-item.type';
export declare namespace IAccountingDebt {
    interface IQuery extends IAccounting.IPageQuery {
        side?: string;
        quick?: string;
        q?: string;
        aging?: string;
        status?: string;
        due_from?: string;
        due_to?: string;
        id?: string;
        partner?: string;
        assignee?: string;
        branch_id?: string;
    }
    interface IRow {
        id: string;
        name: string | null;
        document_no: string | null;
        source: string;
        source_id: string | null;
        voucher_kind: string | null;
        voucher_id: string | null;
        side: string;
        item_kind: string;
        legal_entity_id: string;
        branch_id: string | null;
        partner_uuid: string;
        partner: IAccountingOpenItem.IPartner | null;
        amount: string;
        paid: string;
        remaining: string;
        overdue_amount: string;
        due_date: string;
        original_due_date: string;
        is_rescheduled: boolean;
        is_due_missing: boolean;
        days_overdue: number;
        instalment_count: number;
        document_date: string;
        state: string;
        posting_state: string;
        journal_entry_id: string | null;
        in_books: boolean;
        is_legacy: boolean;
        is_manual: boolean;
        is_counted: boolean;
        assignee_id: string | null;
        description: string | null;
        responsible_uuid: string | null;
        payment_term_id: string | null;
        payment_method_id: string | null;
        payment_note: string | null;
        created_by_staff: string | null;
        held: string;
        held_by: string[];
        available: string;
        currency?: string | null;
        exchange_rate?: string | null;
        foreign_amount?: string | null;
        foreign_paid?: string | null;
        foreign_remaining?: string | null;
        can: {
            update: boolean;
            delete: boolean;
        };
    }
    interface IList extends IAccounting.IPage {
        rows: IRow[];
        partners_unavailable: boolean;
    }
    interface IUnposted {
        amount: string;
        count: number;
        waits_closing: boolean;
    }
    interface ISummary {
        side: string;
        has_branch: boolean;
        in_books: boolean;
        basis: string;
        outstanding: string;
        overdue: string;
        due_soon: string;
        missing_due_dates: number;
        held_manual: {
            count: number;
            amount: string;
        };
        awaiting_invoice: string | null;
        awaiting_receipts?: {
            codes: string[];
            count: number;
        };
        mismatches: Array<{
            legal_entity_id: string;
            ledger: string;
            listed: string;
            difference: string;
            unposted: IUnposted;
            rest: string;
            has_lines: boolean;
        }>;
    }
    interface IInstalment {
        id: string;
        line_no: number;
        due_date: string;
        original_due_date: string;
        amount: string;
        paid: string;
        remaining: string;
        foreign_amount?: string | null;
        foreign_remaining?: string | null;
        late_interest: string;
    }
    interface IPayment {
        id: string;
        date: string;
        kind: string;
        source_kind: string;
        source_id: string;
        source_no: string | null;
        voucher_type: string | null;
        amount: string;
        foreign_amount?: string | null;
    }
    interface IRateChange {
        id: string;
        date: string;
        kind: string;
        source_kind: string;
        source_id: string;
        source_no: string | null;
        amount: string;
    }
    interface IReversePlan {
        lock: string | null;
        document_no: string | null;
        others: string[];
        posting_date?: string;
        period_code?: string;
        late_to_closed_period?: boolean;
    }
    interface IDetail extends IRow {
        instalments: IInstalment[];
        payments: IPayment[];
        rate_changes?: IRateChange[];
        payable_today: string;
        reverse: IReversePlan | null;
        history: IAccounting.IChangeRow[];
    }
    interface IDifferences extends IAccounting.IPage {
        rows: Array<{
            id: string;
            posting_date: string;
            journal_entry_id: string;
            entry_no: string;
            document_no: string | null;
            source_kind: string;
            source_id: string;
            voucher_type: string | null;
            partner_uuid: string | null;
            partner: IAccountingOpenItem.IPartner | null;
            description: string | null;
            amount: string | null;
        }>;
        amount: string | null;
    }
    interface IReverse extends IAccounting.IReason {
        posting_date?: string;
    }
    interface IReversed {
        id: string;
        journal_entry_id: string | null;
    }
}
