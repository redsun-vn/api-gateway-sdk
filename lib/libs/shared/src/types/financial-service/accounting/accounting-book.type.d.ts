import { IAccounting } from './accounting-common.type';
export declare namespace IAccountingBook {
    export interface IRangeQuery extends IAccounting.IPageQuery {
        period_id?: string;
        from?: string;
        to?: string;
        branch_id?: string;
        hide_reversed?: string;
    }
    export interface IEntryQuery extends IRangeQuery {
        open_periods?: string;
        search?: string;
        source_type?: string;
        state?: string;
        amount_from?: string;
        amount_to?: string;
        account?: string;
        counterpart?: string;
        side?: string;
        party?: string;
        lodging_close?: string;
    }
    export interface ILedgerQuery extends IRangeQuery {
        account?: string;
        include_children?: string;
        party?: string;
        kind?: string;
        side?: string;
        counterpart?: string;
    }
    export interface ITrialQuery extends IRangeQuery {
        hide_zero?: string;
    }
    interface IEntryBase {
        id: string;
        entry_no: string;
        entry_kind: string;
        fiscal_period_id: string;
        period_code: string;
        posting_date: string;
        document_date: string;
        document_no: string | null;
        source_kind: string;
        source_id: string;
        business_type: string;
        branch_id: string | null;
        description: string | null;
        reverses_entry_id: string | null;
        late_to_closed_period: boolean;
        prior_year_correction: boolean;
        original_period: string | null;
        created_by: string | null;
        created_at: string;
        is_payroll: boolean;
        reversed: boolean;
        reversed_by_entry_id: string | null;
        reversed_by_entry_no: string | null;
        reverses_entry_no: string | null;
        voucher_type: string | null;
        can_open_source: boolean;
    }
    export interface IEntryRow extends IEntryBase {
        amount_hidden: boolean;
        amount: string | null;
    }
    export interface IEntryList extends IAccounting.IPage {
        rows: IEntryRow[];
        total_debit: string | null;
        total_credit: string | null;
        hidden_excluded: boolean;
        from: string;
        to: string;
        source_types: string[];
    }
    export interface IEntryDetail extends IEntryBase {
        legal_entity_id: string;
        period_state: string;
        period_name: string | null;
        total: string | null;
        hidden: boolean;
        lines: Array<IAccounting.IMoney & {
            currency?: string | null;
            foreign_amount?: string | null;
            exchange_rate?: string | null;
            ledger_account_id: string;
            department_id: string | null;
            partner_uuid: string | null;
            description: string | null;
            amount_hidden: boolean;
            account_code?: string | null;
            account_name?: string | null;
        }>;
        salary_viewers: string[];
    }
    export interface IBalances {
        opening: IAccounting.IMoney;
        movement: IAccounting.IMoney;
        closing: IAccounting.IMoney;
    }
    export interface ILedgerRow extends IAccounting.IMoney, IAccounting.IForeign {
        id: string;
        journal_entry_id: string;
        line_no: number;
        posting_date: string;
        ledger_account_id: string;
        department_id: string | null;
        closing: boolean;
        description: string | null;
        partner_uuid: string | null;
        branch_id: string | null;
        account_code: string;
        entry_no: string;
        document_no: string | null;
        document_date: string;
        source_kind: string;
        source_id: string;
        entry_kind: string;
        reverses_entry_id: string | null;
        late_to_closed_period: boolean;
        prior_year_correction: boolean;
        original_period: string | null;
        reversed_by_entry_id: string | null;
        reverses_entry_no: string | null;
        voucher_type: string | null;
        can_open_source: boolean;
        counterparts: string[];
        is_payroll_group: boolean;
        amount_hidden: boolean;
        balance: IAccounting.IMoney | null;
    }
    export interface ILedger extends IBalances, IAccounting.IPage {
        from: string;
        to: string;
        partial: boolean;
        balances_hidden: boolean;
        hidden_reason: string | null;
        accounts: Array<IBalances & {
            id: string;
            account_code: string;
            name: string;
            balance_nature: string;
            hidden_reason: string | null;
        }>;
        year_to_date: IAccounting.IMoney | null;
        before_closing: (IAccounting.IMoney & {
            balance: string | null;
        }) | null;
        without_branch: IBalances | null;
        neighbours: {
            previous: string | null;
            next: string | null;
        } | null;
        foreign?: IAccounting.IForeignBalances[];
        rows: ILedgerRow[];
        filtered_total: IAccounting.IMoney | null;
        has_running_balance: boolean;
        salary_viewers: string[];
    }
    export interface ITrialRow extends IBalances {
        id: string;
        account_code: string;
        name: string;
        level: number;
        parent_id: string | null;
        balance_nature: string;
        tracks_partner: boolean;
        retired_from: string | null;
        retired: boolean;
        hidden_reason: string | null;
        kinds: Array<IBalances & {
            kind: string;
        }>;
    }
    export interface ITrial {
        from: string;
        to: string;
        partial: boolean;
        rows: ITrialRow[];
        total: IBalances;
        checks: Array<{
            group: string;
            state: string;
            difference: string | null;
        }>;
        salary_viewers: string[];
    }
    export {};
}
