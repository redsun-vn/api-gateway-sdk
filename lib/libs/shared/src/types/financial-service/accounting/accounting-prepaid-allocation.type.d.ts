import { IAccounting } from './accounting-common.type';
import { IAccountingVoucher } from './accounting-voucher.type';
export declare namespace IAccountingPrepaidAllocation {
    interface IQuery extends IAccounting.IPageQuery {
        status?: string;
        period?: string;
    }
    interface ICreate {
        month: string;
    }
    interface ICreated {
        id: string;
        run_no: string;
        existing: boolean;
    }
    interface IVersioned extends IAccounting.INote {
        content_version: number;
    }
    interface ISubmitted extends IAccounting.IApprovers {
        status: string;
    }
    interface IApproved {
        status: string;
        entry_no: string | null;
    }
    interface IReversalRequested extends IAccounting.IApprovers {
        request_id: string | null;
        correction_no: string | null;
    }
    interface IEntryLink {
        id: string;
        entry_no: string;
    }
    interface IRow {
        id: string;
        run_no: string;
        month: string;
        status: string;
        card_count: number;
        total_amount: string;
        is_partial: boolean;
        created_by: string | null;
        approved_by: string | null;
        marks: string[];
        not_posted: boolean;
        is_stale: boolean;
        entry: IEntryLink | null;
        reversal_entry: IEntryLink | null;
    }
    interface IList extends IAccounting.IPage {
        rows: IRow[];
        due: {
            month: string;
            card_count: number;
            amount: string;
        } | null;
        ledger_state: string;
    }
    interface ILine {
        card_id: string;
        card_no: string;
        name: string;
        expense_account_id: string;
        expense_account_code: string;
        expense_account_name: string;
        branch_id: string | null;
        amount: string;
        carried?: Array<{
            month: string;
            amount: string;
        }>;
    }
    interface IEntryLine {
        account_code: string | null;
        account_name: string | null;
        debit: string;
        credit: string;
    }
    interface IEntry extends IEntryLink {
        posting_date: string;
        description: string | null;
        is_reversal: boolean;
        is_reversed: boolean;
        lines: IEntryLine[];
    }
    interface IMissedCard {
        card_id: string;
        card_no: string;
        amount: string;
    }
    interface IReversalRequest extends IAccounting.IApprovers {
        id: string;
        request_code: string;
        correction_no: string | null;
        reason: string | null;
        requested_by: string;
        requested_at: string;
    }
    interface IDetail {
        id: string;
        legal_entity_id: string;
        run_no: string;
        month: string;
        posting_date: string;
        status: string;
        card_count: number;
        total_amount: string;
        is_partial: boolean;
        content_version: number;
        marks: string[];
        editors?: string[];
        created_by: string | null;
        created_at: string;
        submitted_by: string | null;
        submitted_at: string | null;
        approved_by: string | null;
        approved_at: string | null;
        rejected_by: string | null;
        rejected_at: string | null;
        reject_reason: string | null;
        cancelled_by: string | null;
        cancelled_at: string | null;
        reversed_by: string | null;
        reversed_at: string | null;
        reverse_reason: string | null;
        not_posted: boolean;
        waits_for: string | null;
        lines: ILine[];
        expected: {
            lines: IEntryLine[];
            problem: string | null;
        } | null;
        entry_count: number;
        entries: IEntry[];
        sees_entries: boolean;
        stale_cards: string[];
        missed_cards: IMissedCard[];
        is_month_locked: boolean;
        reversal_request: IReversalRequest | null;
        approvers: string[];
        reversers: string[];
        may: {
            allocate: boolean;
            approve: boolean;
            reverse: boolean;
        };
        obstacles: {
            submit: string | null;
            approve: string | null;
            reverse: string | null;
            request_reversal: string | null;
        };
        ledger_state: string;
        history: IAccountingVoucher.IHistoryRow[];
    }
}
