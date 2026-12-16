import { tags } from 'typia';
import { IMktOsCampaign } from './imkt-os-campaign';
import { IMktOsReports } from './imkt-os-reports';
import { IMktOsResults } from './imkt-os-results';
type CalendarDay = string & tags.Pattern<'^\\d{4}-\\d{2}-\\d{2}$'>;
type PositiveInt = number & tags.Type<'uint32'> & tags.Minimum<1>;
export declare namespace IMktOsCampaignOptimization {
    type Range = 'last_7_days' | 'yesterday' | 'since_start' | 'custom';
    type CompareTo = 'previous' | 'campaign';
    interface IQuery {
        range?: Range;
        from?: CalendarDay;
        to?: CalendarDay;
        compare?: CompareTo;
        compare_campaign_id?: PositiveInt;
    }
    interface IDayRange {
        from: string;
        to: string;
    }
    interface IPeriods {
        range: Range;
        current: IDayRange;
        compare: IDayRange | null;
        compare_to: CompareTo;
        compare_campaign: {
            id: number | string;
            name: string;
        } | null;
        compare_truncated: boolean;
        as_of: string;
        days: number;
    }
    type AdsReason = 'no_ads_permission' | 'ads_unavailable' | 'ads_incomplete' | 'ads_stale';
    interface IAdsStatus {
        can_read: boolean;
        available: boolean;
        complete: boolean;
        fresh: boolean;
        reason: AdsReason | null;
        other_timezone_accounts: Array<{
            ad_account_id: string;
            timezone: string;
        }>;
    }
    interface IPacing {
        budget: string | null;
        budget_currency: string | null;
        start_date: string | null;
        end_date: string | null;
        status: IMktOsCampaign.Status;
        spent: IMktOsCampaign.ICurrencyAmount[] | null;
        spent_until: string | null;
    }
    interface INumbers {
        leads: number | null;
        opportunities: number | null;
        won: number | null;
        won_value: number | null;
        ad_spend: IMktOsCampaign.ICurrencyAmount[] | null;
        spend: number | null;
        cpl: number | null;
        roas: number | null;
        order_revenue?: number | null;
        revenue?: number | null;
        opportunity_rate?: number | null;
    }
    interface ITotals extends INumbers {
        order_revenue: number | null;
        revenue: number | null;
        message_cost: number;
        spent: number | null;
        total_cpl: number | null;
        total_roas: number | null;
    }
    interface ISourceRow {
        id: number | string;
        code: string;
        label: string;
        unknown_source: boolean;
        current: INumbers;
        previous: INumbers | null;
        delta: IMktOsReports.IDeltas | null;
    }
    interface IChannelRow {
        channel: string;
        current: INumbers;
        previous: INumbers | null;
        delta: IMktOsReports.IDeltas | null;
        sources: ISourceRow[];
    }
    interface IDailyPoint {
        day: string;
        spend: IMktOsCampaign.ICurrencyAmount[] | null;
        spend_other_timezone: IMktOsCampaign.ICurrencyAmount[] | null;
        leads?: number | null;
        leads_by_code?: Array<{
            id: number | string;
            leads: number;
        }> | null;
        revenue?: number | null;
        spend_by_channel?: Array<{
            channel: string;
            spend: IMktOsCampaign.ICurrencyAmount[];
        }> | null;
    }
    interface IDrivers {
        separable: boolean;
        revenue_change: number;
        parts: {
            leads: number;
            win_rate: number;
            value_per_win: number;
            order_revenue: number;
        } | null;
        by_channel: Array<{
            channel: string;
            change: number;
        }>;
        not_proof_of_cause: true;
    }
    type SuggestionKind = 'review' | 'scale_up' | 'budget';
    type SuggestionReason = 'spend_without_win' | 'cpl_rising' | 'cheap_and_profitable' | 'projected_over_budget' | 'projected_under_budget';
    interface ISuggestion {
        kind: SuggestionKind;
        reason: SuggestionReason;
        channel: string | null;
        figures: Record<string, number | null>;
    }
    type BlockedReason = AdsReason | 'other_timezone' | 'no_end_date' | 'no_budget' | 'not_running';
    interface IBlockedRule {
        rule: 'review_spend_without_win' | 'review_cpl_rising' | 'scale_up' | 'budget';
        reason: BlockedReason;
    }
    interface IJourneyFunnelNumbers {
        enrolled: number;
        replied: number;
        converted: number | null;
        reply_rate: number | null;
        conversion_rate: number | null;
    }
    interface IJourneyDropStep {
        activity_id: number | string;
        seq: number;
        channel: string | null;
        people: number;
    }
    interface IJourneyFunnel {
        result_target: string;
        current: IJourneyFunnelNumbers;
        previous: IJourneyFunnelNumbers | null;
        delta: IMktOsReports.IDeltas | null;
        lift: IMktOsResults.ILift | null;
        lift_window_closed: boolean | null;
        drop_step: IJourneyDropStep | null;
        drop_step_reason: 'no_exit_recorded' | null;
    }
    interface IJourneyRow {
        journey_id: number | string;
        name: string | null;
        status: string;
        current: Pick<IMktOsCampaign.IJourneyMetrics, 'reached' | 'orders' | 'order_revenue' | 'message_cost'>;
        previous: Pick<IMktOsCampaign.IJourneyMetrics, 'reached' | 'orders' | 'order_revenue' | 'message_cost'> | null;
        delta: IMktOsReports.IDeltas | null;
        funnel?: IJourneyFunnel | null;
    }
    interface IDrilldown {
        available: boolean;
        levels: Array<'adset' | 'ad'>;
        reason: AdsReason | 'no_adset_cost' | null;
    }
    interface IResponse {
        campaign_id: number | string;
        periods: IPeriods;
        ads: IAdsStatus;
        pacing: IPacing;
        totals: ITotals;
        totals_previous: ITotals | null;
        totals_delta: IMktOsReports.IDeltas | null;
        channels: IChannelRow[];
        daily: IDailyPoint[];
        daily_leads_available: boolean;
        daily_revenue_available?: boolean;
        drivers: IDrivers | null;
        suggestions: ISuggestion[];
        suggestions_blocked: IBlockedRule[];
        journeys: IJourneyRow[];
        journey_funnel_available: boolean;
        drilldown: IDrilldown;
    }
}
export {};
