import { IAnalyticsLoyalty } from '../analytics-service/ianalytics-loyalty.type';
export declare namespace ILoyaltyOverviewInsights {
    type InsightAction = {
        kind: 'members_segment';
        segment: IAnalyticsLoyalty.MemberSegment;
    } | {
        kind: 'members_chip';
        chip: 'expiring' | 'tier-drop';
    } | {
        kind: 'loyalty_report';
    };
    interface IInsight {
        headline: string;
        detail: string;
        action: InsightAction | null;
    }
    interface IResponse {
        generatedAt: string;
        customer: {
            insights: IInsight[];
            monthNote: string | null;
        };
        loyalty: {
            branchNote: string | null;
        };
    }
}
