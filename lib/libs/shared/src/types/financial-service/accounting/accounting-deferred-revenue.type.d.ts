import { IAccounting } from './accounting-common.type';
import { IAccountingOpenItem } from './accounting-open-item.type';
export declare namespace IAccountingDeferredRevenue {
    type LedgerState = 'not_enabled' | 'trial' | 'official';
    type AllocationKind = 'usage' | 'time' | 'mixed';
    type ContractStatus = 'active' | 'used_up' | 'cancelled' | 'pending_queue';
    type AgeBucket = 'under_3' | 'from_3_to_6' | 'from_6_to_12' | 'over_12';
    type HoldingKind = 'advance' | 'deferred';
    interface IContractQuery extends IAccounting.IPageQuery {
        period_id?: string;
        kind?: string;
        status?: string;
        order_id?: string;
        search?: string;
    }
    interface IContractRow {
        id: string;
        contract_no: string | null;
        card_code: string | null;
        product_name: string | null;
        partner_uuid: string | null;
        partner: IAccountingOpenItem.IPartner | null;
        branch_id: string | null;
        order_id: string;
        order_code: string | null;
        allocation_kind: AllocationKind | null;
        starts_on: string | null;
        ends_on: string | null;
        is_opening: boolean;
        value: string | null;
        recognised: string | null;
        remaining: string;
        status: ContractStatus;
    }
    interface IContractList extends IAccounting.IPage {
        ledger_state: LedgerState;
        rows: IContractRow[];
        summary: {
            count: number;
            value: string;
            recognised: string;
            remaining: string;
        };
    }
    interface IRunRef {
        id: string;
        run_no: string;
    }
    interface IEntryRef {
        id: string;
        entry_no: string;
    }
    interface IRecognition {
        kind: 'usage' | 'time' | 'expiry';
        date: string;
        amount: string;
        period_code: string | null;
        days: number | null;
        run: IRunRef | null;
        entry: IEntryRef | null;
    }
    interface IWaitingReceipt {
        id: string;
        voucher_no: string | null;
        amount: string;
        waits_for: 'verification' | 'posting' | 'collection' | 'arrival';
    }
    interface IContractDetail extends IContractRow {
        waiting: {
            id: string;
            reason: string | null;
            status: string;
            reason_code: string;
        } | null;
        legal_entity_id: string;
        ledger_state: LedgerState;
        card_id: string | null;
        sold_on: string | null;
        units: number | null;
        unit_value: string | null;
        usage_price: string | null;
        time_price: string | null;
        holding: Array<{
            kind: HoldingKind;
            account_code: string;
            account_name: string;
            amount: string;
        }>;
        invoice: {
            status: 'issued' | 'missing' | 'not_due_yet';
            id: string | null;
            invoice_no: string | null;
            issued_on: string | null;
            tax_amount: string | null;
            paid_on: string | null;
        } | null;
        money_on_its_way: string | null;
        waiting_receipts?: IWaitingReceipt[];
        opening: {
            answer: 'new_ledger' | 'this_year' | 'prior_year' | null;
            state: 'waiting_approval' | 'done' | null;
            sold_year: number | null;
            reason: string | null;
            opened_on: string | null;
            original_price: string | null;
            may_change: boolean;
        } | null;
        recognitions: IRecognition[];
        history: IHistoryRow[];
    }
    interface IReopen {
        reason: string;
    }
    interface IReopened {
        queue_id: string | null;
    }
    interface IHistoryRow {
        id: string;
        action: string;
        actor_id: string | null;
        at: string;
        reason: string | null;
    }
    interface IBalanceQuery extends IAccounting.IPageQuery {
        by?: string;
    }
    interface IBalanceRow {
        key: string;
        partner_uuid: string | null;
        partner: IAccountingOpenItem.IPartner | null;
        contract_id: string | null;
        contract_no: string | null;
        product_name: string | null;
        age: AgeBucket | null;
        account_codes: string[];
        contract_count: number;
        balance: string;
    }
    interface IBalance extends IAccounting.IPage {
        ledger_state: LedgerState;
        by: 'customer' | 'contract' | 'age';
        as_of: string;
        rows: IBalanceRow[];
        summary: {
            balance: string;
            untaxed: string;
            unpaid: string;
        };
        compare: {
            lines: Array<{
                kind: HoldingKind;
                account_code: string;
                account_name: string;
                booked: string;
                difference: string;
            }>;
            difference: string;
            is_matched: boolean;
        } | null;
    }
}
