import { IAccountingClosingEntry } from './accounting-closing-entry.type';
import { IAccounting } from './accounting-common.type';
import { IAccountingDeferredRevenue } from './accounting-deferred-revenue.type';
import { IAccountingOpenItem } from './accounting-open-item.type';
export declare namespace IAccountingDeferredRun {
    type Status = 'waiting_approval' | 'posted' | 'rejected' | 'reversed';
    interface IQuery extends IAccounting.IPageQuery {
        period_id?: string;
        status?: string;
    }
    interface IPeriod {
        id: string;
        period_code: string;
        start_date: string;
        end_date: string;
        state: 'open' | 'locking' | 'locked';
    }
    interface IRow extends IAccountingDeferredRevenue.IRunRef {
        period_id: string;
        period_code: string;
        start_date: string;
        end_date: string;
        status: Status;
        is_stale: boolean;
        is_self_approval: boolean;
        contract_count: number;
        total_amount: string;
        is_partial: boolean;
        run_by: string;
        run_at: string;
    }
    interface IList extends IAccounting.IPage {
        ledger_state: IAccountingDeferredRevenue.LedgerState;
        rows: IRow[];
        runner_ids: string[];
    }
    interface IPreviewQuery extends IAccounting.IScopeQuery {
        period_id?: string;
    }
    interface IEarlier {
        from_on: string;
        to_on: string;
        contract_count: number;
        amount: string;
    }
    interface IPreview {
        earlier: IEarlier | null;
        period: IPeriod | null;
        contract_count: number;
        amount: string;
        debit_account: string | null;
        credit_account: string | null;
        way: 'trial' | 'submit' | 'save_and_apply' | 'post';
        replaces: (IAccountingDeferredRevenue.IRunRef & {
            status: Status;
        }) | null;
        locked: IAccountingClosingEntry.ILock | null;
        problem: 'nothing' | 'waiting' | 'up_to_date' | null;
        current_run: IAccountingDeferredRevenue.IRunRef | null;
    }
    interface ILine {
        contract_id: string;
        contract_no: string | null;
        product_name: string | null;
        partner_uuid: string | null;
        partner: IAccountingOpenItem.IPartner | null;
        days: number;
        amount: string;
    }
    interface IEntryLine {
        account_code: string;
        account_name: string;
        contract_id: string | null;
        contract_no: string | null;
        debit: string;
        credit: string;
    }
    interface IEntry extends IAccountingDeferredRevenue.IEntryRef {
        posting_date: string;
        is_reversal: boolean;
        lines: IEntryLine[];
    }
    interface IDetail extends IAccountingDeferredRevenue.IRunRef {
        legal_entity_id: string;
        ledger_state: IAccountingDeferredRevenue.LedgerState;
        period: IPeriod;
        posting_date: string;
        status: Status;
        is_stale: boolean;
        is_self_approval: boolean;
        row_version: number;
        contract_count: number;
        total_amount: string;
        is_partial: boolean;
        earlier: IEarlier | null;
        run_by: string;
        run_at: string;
        decision: {
            by: string | null;
            at: string;
            reason: string | null;
        } | null;
        reversed: {
            by: string | null;
            at: string;
        } | null;
        replaced_by: IAccountingDeferredRevenue.IRunRef | null;
        lines: ILine[];
        entries: IEntry[];
        expected: {
            lines: IEntryLine[];
            problem: string | null;
        } | null;
        approver_ids: string[];
        runner_ids: string[];
        actions: Array<{
            code: 'approve' | 'reject' | 'rerun';
            locked: IAccountingClosingEntry.ILock | null;
        }>;
        history: Array<IAccountingDeferredRevenue.IHistoryRow & {
            on_behalf_of: string | null;
            delegation_no: string | null;
        }>;
    }
    interface ICreate {
        period_id: string;
    }
    interface ISeen {
        row_version: number;
        level_no?: number;
    }
    interface IReject extends ISeen {
        reason: string;
    }
    interface ISaved extends IAccountingDeferredRevenue.IRunRef {
        status: Status;
        row_version: number;
    }
}
