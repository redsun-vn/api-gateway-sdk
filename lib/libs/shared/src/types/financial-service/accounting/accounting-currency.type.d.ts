import { IAccounting } from './accounting-common.type';
export declare namespace IAccountingCurrency {
    type RateType = 'buy' | 'sell' | 'average';
    type RateSource = 'manual' | 'import' | 'computed';
    type SettlementMethod = 'specific' | 'weighted_average';
    interface IQuery extends IAccounting.IPageQuery {
        currency?: string;
        bank?: string;
        rate_type?: RateType;
        from?: string;
        to?: string;
    }
    interface ICurrency {
        code: string;
        name: string;
        decimal_places: number;
        active: boolean;
        is_used: boolean;
        decimals_locked?: boolean;
        latest_rate: {
            rate: string;
            rate_type: RateType;
            rate_date: string;
            bank: string;
        } | null;
    }
    interface IRate {
        id: string;
        rate_date: string;
        currency: string;
        bank: string;
        rate_type: RateType;
        rate: string;
        source: RateSource;
        file_name: string | null;
        entered_by: string | null;
        entered_at: string;
        used_for_average: boolean;
        locked: boolean;
        has_history: boolean;
    }
    interface IRateList extends IAccounting.IPage {
        rows: IRate[];
    }
    interface IRateHistory {
        rows: Array<{
            id: string;
            action: string;
            before: string | null;
            after: string;
            source: RateSource;
            file_name: string | null;
            actor_id: string | null;
            at: string;
        }>;
    }
    interface IAccount {
        ledger_account_id: string;
        account_code: string;
        name: string;
        tracked: boolean;
        currencies: string[];
    }
    interface IMethod {
        settlement: SettlementMethod;
        settlement_choices: SettlementMethod[];
        next: {
            settlement: SettlementMethod;
            from: string;
        } | null;
        cash_out: 'moving_average';
        revaluation_bank: string | null;
        revaluation_rate_type: RateType;
        deposits_use_own_bank: boolean;
    }
    interface IMissingRate {
        currency: string;
        bank: string;
        date: string;
        fallback: string | null;
    }
    interface ISettings {
        base_currency: string;
        base_decimal_places: number;
        currencies: ICurrency[];
        banks: string[];
        default_rate_type: RateType;
        rates: IRateList;
        missing_rates: IMissingRate[];
        accounts: IAccount[] | null;
        method: IMethod;
        can: {
            update: boolean;
        };
        editor_ids: string[];
    }
    interface ICurrencySave {
        previous_code?: string;
        code: string;
        name: string;
        decimal_places: number;
        active: boolean;
    }
    interface IRateSave {
        id?: string;
        rate_date: string;
        currency: string;
        bank: string;
        rate_type: RateType;
        rate: string;
    }
    interface IMethodSave {
        settlement: SettlementMethod;
        revaluation_bank: string | null;
    }
    interface ISave {
        currency?: ICurrencySave;
        rate?: IRateSave;
        accounts?: Array<{
            ledger_account_id: string;
            currencies: string[];
        }>;
        method?: IMethodSave;
    }
    interface IRunRef {
        id: string;
        voucher_no: string;
        period_code?: string;
    }
    interface ISaved {
        stale_runs: IRunRef[];
    }
    interface IImportError {
        row_no: number;
        cells: string[];
        reason: string;
    }
    interface IImported extends ISaved {
        accepted: number;
        failed: number;
        columns: string[];
        errors: IImportError[];
    }
    interface ITemplate {
        sheet: string;
        columns: string[];
        rows: string[][];
    }
    interface IOptionQuery extends IAccounting.IScopeQuery {
        date?: string;
    }
    interface IOptions {
        base_currency: string;
        base_decimal_places: number;
        currencies: Array<{
            code: string;
            name: string;
            decimal_places: number;
            rate: string | null;
            rate_type: RateType | null;
            rate_date: string | null;
            bank: string | null;
        }>;
        accounts: Array<{
            ledger_account_id: string;
            currencies: string[];
        }>;
    }
}
