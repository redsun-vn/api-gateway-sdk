import { IAccounting } from './accounting-common.type';
import { IAccountingCurrency } from './accounting-currency.type';
export declare namespace IAccountingFxRevaluation {
    type Status = 'waiting_approval' | 'posted' | 'rejected' | 'reversed';
    type TaxGroup = 'assets' | 'liabilities';
    interface IRunRef {
        id: string;
        voucher_no: string;
    }
    interface ILock {
        code: 'runner_cannot_approve' | 'stale' | 'period_locked' | 'year_not_filed_all_locked';
        staff_ids?: string[];
        period_code?: string | null;
        year?: string | null;
    }
    interface IAction {
        code: 'approve' | 'reject' | 'rerun';
        locked: ILock | null;
    }
    interface IQuery extends IAccounting.IPageQuery {
        period_id?: string;
        status?: string;
    }
    interface IRow extends IRunRef {
        legal_entity_id: string;
        period_id: string;
        period_code: string;
        status: Status;
        is_stale: boolean;
        is_self_approval: boolean;
        is_unofficial: boolean;
        gain: string;
        loss: string;
        run_by: string;
        run_at: string;
        approved_by: string | null;
        approved_at: string | null;
    }
    interface IPeriod {
        id: string;
        code: string;
        state: 'open' | 'locked' | 'reopened';
    }
    interface IList extends IAccounting.IPage {
        state: 'not_enabled' | 'ready';
        is_unofficial: boolean;
        rows: IRow[];
        periods: IPeriod[];
        can: {
            run: boolean;
        };
        runner_ids: string[];
    }
    interface IPreviewQuery extends IAccounting.IScopeQuery {
        period_id: string;
        refundable?: string;
    }
    interface IBlock {
        code: 'period_locked' | 'year_not_filed_all_locked' | 'run_pending' | 'already_posted' | 'no_foreign_balance' | 'missing_rate' | 'missing_deposit_bank_rate' | 'missing_deposit_bank' | 'missing_revaluation_bank' | 'gain_loss_account_missing';
        currency?: string | null;
        bank?: string | null;
        date?: string | null;
        account?: string | null;
        run?: IRunRef | null;
        staff_ids?: string[];
    }
    interface IFallback {
        currency: string;
        bank: string;
        date: string;
        fallback: string;
    }
    interface IPrepayment {
        id: string;
        partner_uuid: string | null;
        partner_name: string | null;
        account_code: string;
        document_no: string | null;
        document_date: string;
        currency: string;
        foreign_amount: string;
        book_amount: string;
    }
    interface IRateBasis {
        rate_type: IAccountingCurrency.RateType;
        bank: string | null;
        date: string;
        deposits_use_own_bank: boolean;
    }
    interface IDistantRate {
        kind: 'cash_book_receipt' | 'cash_book_payment' | 'purchase_invoice' | 'sales_invoice';
        id: string;
        document_no: string | null;
        document_date: string;
        currency: string;
        rate: string;
        average_rate: string;
        average_date: string;
        bank: string;
        deviation_percent: string;
    }
    interface IDistantRates {
        limit_percent: string;
        count: number;
        rows: IDistantRate[];
    }
    interface IPreview {
        period_id: string;
        period_code: string;
        basis: IRateBasis;
        account_count: number;
        gain: string;
        loss: string;
        prepayments: IPrepayment[];
        blocks: IBlock[];
        fallbacks: IFallback[];
        distant_rates?: IDistantRates | null;
        replaces: (IRunRef & {
            status: Status;
        }) | null;
        posts_at_once: 'self_approval' | 'no_approval' | 'trial' | null;
    }
    interface ILine {
        id: string;
        account_code: string;
        account_name: string;
        counterparty: string | null;
        partner_uuid: string | null;
        currency: string;
        foreign_balance: string;
        book_amount: string;
        closing_rate: string;
        rate_bank: string;
        rate_date: string;
        revalued_amount: string;
        difference: string;
        result: 'gain' | 'loss' | 'none';
        tax_group: TaxGroup;
    }
    interface IEntryLine extends IAccounting.IMoney {
        account_code: string;
        account_name: string;
        description: string | null;
        is_net_transfer: boolean;
    }
    interface ITaxTotal {
        group: TaxGroup;
        gain: string;
        loss: string;
    }
    interface IDetail extends IRow {
        row_version: number;
        posting_date: string;
        basis: IRateBasis;
        lines: ILine[];
        total: {
            book_amount: string;
            revalued_amount: string;
            difference: string;
        };
        entry_lines: IEntryLine[];
        entry: {
            id: string;
            entry_no: string;
        } | null;
        tax: ITaxTotal[];
        refundable: Array<IPrepayment & {
            reason: string;
        }>;
        fallbacks: IFallback[];
        approver_ids: string[];
        runner_ids: string[];
        decision: {
            by: string | null;
            at: string;
            reason: string | null;
        } | null;
        reversed: {
            by: string | null;
            at: string;
        } | null;
        replaced_by: IRunRef | null;
        step_done: boolean;
        actions: IAction[];
        history: Array<{
            id: string;
            action: string;
            actor_id: string | null;
            at: string;
            reason: string | null;
            on_behalf_of?: string | null;
            delegation_no?: string | null;
        }>;
    }
    interface IRefundable {
        id: string;
        reason: string;
    }
    interface ICreate {
        period_id: string;
        refundable?: IRefundable[];
    }
    interface ISeen {
        row_version: number;
    }
    interface IRerun extends ISeen {
        refundable?: IRefundable[];
    }
    interface IReject extends ISeen, IAccounting.IReason {
    }
    interface ISaved extends IRunRef {
        status: Status;
        row_version: number;
        period_code: string;
        is_self_approval: boolean;
    }
}
