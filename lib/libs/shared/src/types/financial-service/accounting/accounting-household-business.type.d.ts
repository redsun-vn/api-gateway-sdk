import { IAccounting } from './accounting-common.type';
export declare namespace IAccountingHouseholdBusiness {
    interface IGroup {
        code: string;
        name: string;
        books: string[];
        reports: string[];
        taxes: {
            vat: 'ratio' | 'deduct';
            income: 'revenue' | 'profit';
        } | null;
        revenue_limit: {
            limit: string;
            source: string;
        } | null;
    }
    interface INamed {
        code: string;
        name: string;
    }
    interface IOpeningFigure {
        key: string;
        name: string;
        signed: boolean;
        amount: string;
    }
    interface ICriterion extends INamed {
        unit: 'people' | 'money';
        limit: string | null;
        sector_limits: Record<string, string>;
        value: string | null;
        hidden: boolean;
        year: string;
        so_far: boolean;
    }
    interface IIndustry {
        code: string;
        name: string;
        vat_ratio: string | null;
        income_ratio: string | null;
    }
    interface IRegime {
        code: string;
        name: string;
        groups: IGroup[];
        other_tax_books: string[];
        optional_books: INamed[];
        first_year_from: string | null;
        package_code: string | null;
        opening_figures: IOpeningFigure[];
        opening_locked_by?: string | null;
        criteria: ICriterion[];
        criteria_source: string | null;
        sectors: INamed[];
        industries: IIndustry[];
    }
    interface IChoice {
        id: string;
        regime_code: string;
        regime_name: string;
        group_code: string;
        group_name: string;
        other_taxes: boolean;
        effective_from: string;
        books: string[];
        allowance_industry: string | null;
        bookkeeper_id: string | null;
        optional_books: string[];
        business_sector: string | null;
        business_sector_name: string | null;
        reason: string;
        changed_by: string | null;
        changed_at: string;
    }
    interface IMonth {
        period_code: string;
        locked: boolean;
        starts_tax_period: boolean;
        starts_year: boolean;
    }
    interface IRevenueNotice {
        year: string;
        amount: string;
        threshold: string;
        percent: number;
        level: string;
        register_by: string | null;
        profit_method_from: string | null;
    }
    interface IAttention {
        revenue: IRevenueNotice | null;
        ungrouped_items: number;
    }
    interface IRates {
        checked_on: string;
        filing_period: string;
        exempt_revenue: string | null;
        income_tax_free: string | null;
        profit_rates: Array<{
            revenue_to: string | null;
            rate: string;
        }>;
        income_tax_cut: {
            rate: string;
            revenue_to: string;
        } | null;
        vat_cut: {
            rate: string;
        } | null;
    }
    interface IOpeningMoney {
        money_source_id: string;
        amount: string;
    }
    interface IMoneySource {
        id: string;
        name: string;
        type: string;
        opening_amount: string;
    }
    interface IEarlierRevenue {
        from: string;
        to: string;
        found: string;
        amount: string;
        confirmed: boolean;
        confirmed_by: string | null;
        confirmed_at: string | null;
        can_change: boolean;
    }
    interface IConfirmRevenue {
        amount: string;
    }
    interface ISettings {
        legal_entity_id: string;
        legal_name: string;
        double_entry: boolean;
        ledger_state: 'not_enabled' | 'trial' | 'official';
        start_month: string | null;
        current: IChoice | null;
        scheduled: IChoice | null;
        first_choice_from?: string | null;
        regimes: IRegime[];
        months: IMonth[];
        default_month: string | null;
        reason_required: boolean;
        profit_method_until: string | null;
        attention: IAttention;
        earlier_revenue: IEarlierRevenue | null;
        rates: IRates | null;
        money_sources: IMoneySource[];
    }
    interface IChange {
        regime_code: string;
        group_code: string;
        other_taxes: boolean;
        effective_from: string;
        allowance_industry?: string | null;
        bookkeeper_id?: string | null;
        optional_books?: string[];
        business_sector?: string | null;
        opening_figures?: Record<string, string> | null;
        reason?: string | null;
    }
    interface IStart {
        start_month: string;
        opening_money: IOpeningMoney[];
    }
    interface IHistoryRow {
        choice: IChoice;
        before: IChoice | null;
        replaced: boolean;
    }
    interface IHistory extends IAccounting.IPage {
        rows: IHistoryRow[];
    }
    interface IItemQuery extends IAccounting.IPageQuery {
        period?: string;
        all?: string;
    }
    interface IItem {
        key: string;
        product_id: string | null;
        name: string;
        code?: string | null;
        revenue: string;
        industry_code: string | null;
        vat_cut: boolean;
    }
    interface IItemList extends IAccounting.IPage {
        rows: IItem[];
    }
    interface IItemIndustry {
        key: string;
        industry_code: string;
        vat_cut?: boolean;
    }
    interface IAssign {
        items: IItemIndustry[];
    }
}
