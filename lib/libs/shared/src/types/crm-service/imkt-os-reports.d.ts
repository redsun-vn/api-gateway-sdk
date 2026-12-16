import { tags } from 'typia';
import { IMktOsResults } from './imkt-os-results';
type DateOnly = string & tags.Pattern<'^\\d{4}-\\d{2}-\\d{2}$'>;
export declare namespace IMktOsReports {
    type Tab = 'mine' | 'staff' | 'company';
    type StaffTarget = 'lead' | 'opportunity' | 'customer';
    interface IPeriodQuery {
        from?: DateOnly;
        to?: DateOnly;
    }
    type CompareMode = 'none' | 'previous' | 'year_ago';
    type PeriodUnit = 'week' | 'month' | 'custom';
    interface IReportQuery extends IPeriodQuery {
        compare?: CompareMode;
        period_unit?: PeriodUnit;
    }
    interface IStaffReportQuery extends IReportQuery {
        target?: StaffTarget;
    }
    interface IMetricDelta {
        current: number | null;
        previous: number | null;
        change: number | null;
        change_pct: number | null;
        tone: 'good' | 'bad' | 'neutral';
        flag: 'new' | 'low_data' | null;
        maturing: boolean;
    }
    type IDeltas = Record<string, IMetricDelta>;
    interface ICompareInfo {
        mode: 'previous' | 'year_ago';
        current: IPeriod;
        period: IPeriod | null;
        truncated: boolean;
        note: 'leap_day' | 'no_matching_week' | null;
    }
    type LiftChange = 'better' | 'worse' | 'inconclusive';
    interface IAccess {
        tabs: Tab[];
        all_staff: boolean;
        staff_ids: number[] | null;
    }
    interface IPeriod {
        from: string;
        to: string;
    }
    interface IMedian {
        median_minutes: number | null;
        count: number;
        median_hidden: boolean;
    }
    interface IMineReport {
        period: IPeriod;
        tasks: {
            total: number;
            completed: number;
            on_time: number;
            overdue: number;
        };
        replies: IMedian & {
            replied: number;
            unanswered: number;
        };
        results: {
            reached: number;
            opportunities: number;
            stage_changed: number;
            won: number;
            won_value: number;
            orders: number;
            order_value: number;
            reached_to_opportunity?: number;
            opportunity_rate: number | null;
            reached_to_won?: number;
            won_rate?: number | null;
            counts_only: boolean;
        };
        approvals: (IMedian & {
            decided: number;
            declined: number;
        }) | null;
        attribution_window_days?: number;
        compare?: ICompareInfo;
        comparison?: IMineNumbers | null;
        delta?: IDeltas;
    }
    type IMineNumbers = Omit<IMineReport, 'compare' | 'comparison' | 'delta'>;
    interface IStaffRow {
        staff_id: number | null;
        staff_name: string | null;
        reached: number;
        opportunities: number;
        won: number;
        won_value: number;
        opportunity_rate: number | null;
        won_rate: number | null;
        counts_only: boolean;
        tasks_total: number;
        tasks_on_time: number;
        on_time_rate: number | null;
        reply: IMedian;
        approval: IMedian;
        delta?: IDeltas;
        new_in_period?: boolean;
    }
    interface IStaffReport {
        period: IPeriod;
        target: string | null;
        rows: IStaffRow[];
        median: {
            opportunity_rate: number | null;
            won_rate: number | null;
            on_time_rate: number | null;
            reply_minutes: number | null;
            approval_minutes: number | null;
        };
        attribution_window_days?: number;
        compare?: ICompareInfo;
        median_delta?: IDeltas;
    }
    interface IJourneyRow {
        campaign_id: number;
        name: string | null;
        target: string | null;
        status: string | null;
        approved_at: string | null;
        reached: number;
        click_rate: number | null;
        opened?: number;
        open_rate?: number | null;
        reply_rate: number | null;
        unsubscribe_rate: number | null;
        conversions: number;
        conversion_rate: number | null;
        order_revenue: number;
        won_value: number;
        revenue_per_recipient: number | null;
        message_cost: number;
        ai_credits: number;
        ai_cost: number | null;
        cost_per_result: number | null;
        revenue_per_cost: number | null;
        lift: IMktOsResults.ILift | null;
        advice: IMktOsResults.IAdvice[];
        counts_only: boolean;
        delta?: IDeltas;
        new_in_period?: boolean;
    }
    interface ICompanyReport {
        period: IPeriod;
        totals: {
            enrolled: number;
            reached: number;
            replied: number;
            unsubscribed: number;
            conversions: {
                lead: number;
                opportunity: number;
                customer: number;
            };
            order_revenue: number;
            won_value: number;
            message_cost: number;
            ai_credits: number;
            credit_price_vnd: number | null;
            ai_cost: number | null;
            revenue_per_cost: number | null;
            revenue_minus_cost: number;
        };
        funnel: Array<{
            step: 'enrolled' | 'reached' | 'replied' | 'converted';
            count: number;
        }>;
        journeys: IJourneyRow[];
        average: IJourneyRow;
        trend: Array<{
            month: string;
            order_revenue: number;
            won_value: number;
            message_cost: number;
            ai_cost: number | null;
        }>;
        lift: IMktOsResults.ILift | null;
        lift_in_period?: {
            lift: IMktOsResults.ILift;
            window_closed: boolean;
        } | null;
        attribution_window_days?: number;
        compare?: ICompareInfo;
        comparison?: {
            totals: ICompanyReport['totals'];
            funnel: ICompanyReport['funnel'];
            lift_in_period: {
                lift: IMktOsResults.ILift;
                window_closed: boolean;
            } | null;
        } | null;
        delta?: IDeltas;
        lift_change?: LiftChange | null;
    }
    type PeriodGrain = 'week' | 'month' | 'quarter' | 'year';
    type StaffGridMetric = 'reached' | 'opportunities' | 'won' | 'won_value' | 'opportunity_rate' | 'won_rate' | 'tasks_total' | 'tasks_on_time' | 'on_time_rate' | 'reply_minutes' | 'approval_minutes';
    interface IPeriodGridQuery {
        tab: Tab;
        grain: PeriodGrain;
        count: number & tags.Type<'uint32'> & tags.Minimum<1> & tags.Maximum<13>;
        to?: DateOnly;
        metric?: StaffGridMetric;
    }
    interface IGridPeriod {
        from: string;
        to: string;
        running: boolean;
    }
    type GridTotalNote = 'span_over_366_days' | 'not_additive' | 'unavailable' | 'too_many_campaigns';
    type GridCellNote = 'too_many_campaigns';
    interface IPeriodGridMetric {
        key: string;
        kind: 'count' | 'money' | 'rate' | 'ratio' | 'median';
        values: Array<number | null>;
        deltas: Array<IMetricDelta | null>;
        total: number | null;
        total_note: GridTotalNote | null;
        notes?: Array<GridCellNote | null>;
    }
    interface IPeriodGridStaffRow {
        staff_id: number | null;
        staff_name: string | null;
        values: Array<number | null>;
        deltas: Array<IMetricDelta | null>;
        total: number | null;
        total_note: GridTotalNote | null;
    }
    interface IPeriodGrid {
        tab: Tab;
        grain: PeriodGrain;
        periods: IGridPeriod[];
        metrics: IPeriodGridMetric[];
        staff?: {
            key: StaffGridMetric;
            kind: IPeriodGridMetric['kind'];
            rows: IPeriodGridStaffRow[];
        };
        attribution_window_days?: number;
    }
    type RecordMetric = 'opportunities' | 'won' | 'orders' | 'conversions_lead' | 'conversions_opportunity' | 'conversions_customer';
    interface IRecordsQuery extends IPeriodQuery {
        tab: Tab;
        metric: RecordMetric;
        staff_id?: number & tags.Type<'uint32'> & tags.Minimum<1>;
        unassigned?: boolean;
        target?: StaffTarget;
    }
    interface IReportRecord {
        record_type: 'opportunity' | 'order';
        record_id: string;
        record_name: string | null;
        lead_id: number | null;
        person_name: string | null;
        occurred_at: string;
        value: number | null;
        campaign_id: number;
        campaign_name: string | null;
        source_event: string;
    }
    interface IReportRecords {
        metric: RecordMetric;
        period: IPeriod;
        total: number;
        truncated: boolean;
        items: IReportRecord[];
    }
}
export {};
