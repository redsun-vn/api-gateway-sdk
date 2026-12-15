import { tags } from 'typia';
type DateOnly = string & tags.Pattern<'^\\d{4}-\\d{2}-\\d{2}$'>;
export declare namespace IMktOsReportGoals {
    type Tab = 'mine' | 'company';
    type Metric = 'leads' | 'revenue' | 'cpl' | 'roas';
    interface IQuery {
        tab: Tab;
        from?: DateOnly;
        to?: DateOnly;
    }
    type MissingReason = 'no_ads_permission' | 'ads_unavailable' | 'not_per_staff' | 'no_data';
    interface IGoal {
        target_id: number;
        metric: Metric;
        better: 'up' | 'down';
        period_start: DateOnly;
        period_end: DateOnly;
        target: number;
        actual: number | null;
        achievement_pct: number | null;
        period_matches: boolean;
        missing: MissingReason | null;
    }
    interface IReport {
        tab: Tab;
        period: {
            from: DateOnly;
            to: DateOnly;
        };
        goals: IGoal[] | null;
    }
}
export {};
