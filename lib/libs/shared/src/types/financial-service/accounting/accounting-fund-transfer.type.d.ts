import { IAccountingApprovalLevel } from './accounting-approval-level.type';
import { IAccounting } from './accounting-common.type';
import { IAccountingVoucher } from './accounting-voucher.type';
export declare namespace IAccountingFundTransfer {
    interface IQuery extends IAccounting.IPageQuery {
        status?: string;
        quick?: string;
        source?: string;
        from?: string;
        to?: string;
        q?: string;
        not_posted?: string;
    }
    interface ICreate {
        from_source_id: string;
        to_source_id: string;
        amount: string;
        transfer_date: string;
        reason?: string | null;
    }
    interface IUpdate extends ICreate {
        content_version: number;
    }
    interface IVersioned extends IAccounting.INote {
        content_version: number;
    }
    interface ISaved {
        id: string;
        transfer_no: string;
        status: string;
        content_version: number;
    }
    interface ISubmitted extends IAccounting.IApprovers {
        status: string;
    }
    interface IApproved extends IAccounting.IDone {
        next_approval?: IAccountingApprovalLevel.INext | null;
    }
    interface IConfirm extends IAccounting.INote {
        posting_date?: string | null;
    }
    interface IConfirmSent extends IConfirm {
        received_at_once?: boolean;
    }
    interface IReverse extends IAccounting.IReason {
        money_left?: 'not_left' | 'returned' | null;
        returned_on?: string | null;
    }
    interface IReversalRequested extends IAccounting.IApprovers {
        request_id: string | null;
        correction_no: string | null;
    }
    interface ISource {
        id: string;
        name: string;
        type: string;
        active: boolean;
        branch_id: string | null;
    }
    interface IRow {
        id: string;
        transfer_no: string;
        status: string;
        transfer_date: string;
        amount: string;
        reason: string | null;
        marks: string[];
        created_by: string | null;
        sent_by: string | null;
        received_by: string | null;
        sent_on: string | null;
        received_on: string | null;
        from_branch_id: string | null;
        to_branch_id: string | null;
        from_source: ISource;
        to_source: ISource;
        not_posted: boolean;
        days_in_transit: number | null;
        is_late: boolean;
        waiting_for: string[] | null;
    }
    interface IList extends IAccounting.IPage {
        rows: IRow[];
        amount: string;
        counts: Record<string, number>;
        cards: {
            in_transit: {
                count: number;
                amount: string;
            };
            late: {
                days: number;
                count: number;
                transfers: Array<{
                    id: string;
                    transfer_no: string;
                }>;
            };
        };
        ledger_state: string;
    }
    interface IEntryLine {
        account_code: string | null;
        debit: string;
        credit: string;
    }
    interface IEntry {
        id: string;
        entry_no: string;
        step: string;
        posting_date: string;
        description: string | null;
        is_reversal: boolean;
        is_reversed: boolean;
        lines: IEntryLine[];
    }
    interface IStatementLine {
        id: string;
        statement_id: string;
        source_name: string;
        transaction_date: string;
        reference: string | null;
        is_matched: boolean;
    }
    interface IExpected {
        lines: IEntryLine[];
        problem: string | null;
    }
    interface IConfirmers {
        allowed: string[];
        keepers: string[];
    }
    interface IRequest extends IAccounting.IApprovers {
        id: string;
        request_code: string;
        correction_no: string | null;
        gate_code: string;
        requested_by: string;
        requested_at: string;
        note: string | null;
        money_left: string | null;
        returned_on: string | null;
        is_outdated: boolean;
        current_level?: number;
        total_levels?: number;
        steps?: IAccountingApprovalLevel.IStep[];
    }
    interface IDetail {
        id: string;
        legal_entity_id: string;
        transfer_no: string;
        status: string;
        from_source_id: string;
        to_source_id: string;
        from_source: ISource;
        to_source: ISource;
        from_branch_id: string | null;
        to_branch_id: string | null;
        amount: string;
        transfer_date: string;
        reason: string | null;
        content_version: number;
        marks: string[];
        editors: string[];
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
        cancel_reason: string | null;
        sent_by: string | null;
        sent_at: string | null;
        sent_on: string | null;
        sent_note: string | null;
        sent_posting_state: string | null;
        sent_entry_id: string | null;
        received_at_once: boolean;
        received_by: string | null;
        received_at: string | null;
        received_on: string | null;
        received_note: string | null;
        received_posting_state: string | null;
        received_entry_id: string | null;
        reversed_by: string | null;
        reversed_at: string | null;
        reverse_reason: string | null;
        money_left: string | null;
        returned_on: string | null;
        returned_posting_state: string | null;
        returned_entry_id: string | null;
        not_posted: boolean;
        days_in_transit: number | null;
        is_late: boolean;
        ledger_state: string;
        may: {
            create: boolean;
            update: boolean;
            delete: boolean;
            approve: boolean;
            confirm_sent: boolean;
            confirm_receipt: boolean;
            reverse: boolean;
        };
        from_balance: string | null;
        confirmers: {
            sent: IConfirmers | null;
            received: IConfirmers;
        } | null;
        entry_count: number;
        entries: IEntry[];
        sees_entries: boolean;
        expected: {
            sent: IExpected | null;
            received: IExpected | null;
        };
        statement_lines?: IStatementLine[];
        queue_rows: Array<{
            id: string;
            step: string;
            status: string;
            reason_code: string;
            reason_detail: string | null;
        }>;
        reversal: {
            obstacle: string | null;
            holders: string[];
        } | null;
        requests: IRequest[];
        attachments: IAccounting.IAttachment[];
        history: IAccountingVoucher.IHistoryRow[];
    }
    interface IPrint {
        legal_entity_name: string | null;
        transfer_no: string;
        transfer_date: string;
        amount: string;
        reason: string | null;
        created_by: string | null;
        from_name: string;
        from_bank_account_id: string | null;
        from_account_number: string | null;
        to_name: string;
        to_type: string;
        to_bank_account_id: string | null;
        to_account_number: string | null;
    }
}
