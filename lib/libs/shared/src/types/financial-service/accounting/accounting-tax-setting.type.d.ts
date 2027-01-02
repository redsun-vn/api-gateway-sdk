import { IAccounting } from './accounting-common.type';
export declare namespace IAccountingTaxSetting {
    type Method = 'deduction' | 'direct';
    type Frequency = 'month' | 'quarter';
    interface ISetting {
        method: Method;
        frequency: Frequency;
        effective_period: string;
        effective_from: string;
        industry_code: string | null;
        previous_year_revenue: string | null;
        is_new_business: boolean;
        created_by: string;
        created_at: string;
    }
    interface IIndustry {
        code: string;
        name: string;
        ratio: string;
        effective_from: string;
    }
    interface IRate {
        value: string;
        kind: string;
        name: string | null;
        from: string | null;
        to: string | null;
        source: string | null;
        checked_at: string | null;
    }
    interface IStartChoice {
        period_code: string;
        start_date: string;
        has_declaration: boolean;
    }
    interface IDetail {
        legal_entity_id: string;
        legal_name: string;
        current: ISetting | null;
        upcoming: ISetting | null;
        month_starts: IStartChoice[];
        quarter_starts: IStartChoice[];
        industries: IIndustry[];
        quarterly_revenue_limit: string | null;
        previous_year: number;
        ledger_revenue: string | null;
        quarterly_not_eligible: {
            year: number;
            amount: string;
            threshold: string;
            from_period: string;
        } | null;
        rates: IRate[];
        rates_known: boolean;
        can_update: boolean;
        editor_ids: string[];
    }
    interface ISave {
        method: Method;
        frequency: Frequency;
        effective_period: string;
        industry_code?: string | null;
        previous_year_revenue?: string | null;
        is_new_business?: boolean;
    }
    interface ISaved {
        setting: ISetting;
        registration_notice_year: number | null;
    }
    interface IHistoryQuery extends IAccounting.IPageQuery {
        from?: string;
        to?: string;
    }
}
