export declare namespace IAnalyticsLoyalty {
    type MemberSegment = 'NEW' | 'DORMANT' | 'CHURN_RISK' | 'NEEDS_ATTENTION' | 'UPGRADE_POTENTIAL' | 'LOYAL' | 'OCCASIONAL';
    type ProgramPeriod = 'LAST_30_DAYS' | 'THIS_MONTH' | 'THIS_QUARTER' | 'THIS_YEAR';
    interface IProgramOverviewQuery {
        period?: ProgramPeriod;
    }
    interface IActive90d {
        members: number;
        total: number;
    }
    interface ILevelCount {
        levelId: number;
        levelName: string;
        members: number;
    }
    interface ICustomerOverview {
        dataAsOf: string | null;
        scoredAt: string | null;
        members: number;
        unscoredMembers: number;
        companyCustomers: number;
        memberRevenue90d: number;
        segments: {
            segment: MemberSegment;
            members: number;
            revenue90d: number;
        }[];
        churn: {
            members: number;
            topTierMembers: number;
            topTierLevelIds: number[];
            medianCadenceDays: number | null;
            avgDaysOverCadence: number | null;
            avgMonthlySpendBefore: number | null;
            totalMonthlySpend: number;
            keepHalf: number;
        };
        active90d: IActive90d;
        valueByLevel: {
            levelId: number;
            levelName: string;
            members: number;
            avgValue: number;
        }[];
        newMembers: {
            last30d: number;
            months: {
                month: string;
                members: number;
            }[];
            deviatingMonth: string | null;
        };
        receivables: {
            total: number;
            debtors: number;
            overdueAmount: number;
            overdueDebtors: number;
            oldestOverdue: {
                partnerUuid: string;
                name: string;
                daysOverdue: number;
            } | null;
        } | null;
    }
    interface IProgramOverview {
        dataAsOf: string | null;
        period: {
            key: string;
            from: string;
            to: string;
        };
        cost: {
            pointsRedeemed: number;
            pointValue: number | null;
            redeemedValue: number;
            levelDiscount: number;
            levelOfferDiscount: number;
            total: number;
            revenue: number;
            percentOfRevenue: number | null;
        };
        sales: {
            memberRevenue: number;
            totalRevenue: number;
            memberOrders: number;
            guestOrders: number;
            memberAov: number | null;
            guestAov: number | null;
            buyingMembers: number;
            ordersPerMember: number | null;
        };
        active90d: IActive90d;
        secondPurchase: {
            month: string;
            cohort: number;
            repeaters: number;
            rate: number | null;
        }[];
        newMembers: {
            total: number;
            bySource: {
                source: string;
                members: number;
            }[];
        };
        unusedPoints: {
            points: number;
            value: number | null;
            trend: {
                month: string;
                value: number;
            }[];
        };
        branches: {
            total: number;
            averageShare: number | null;
            rows: {
                branchId: string;
                name: string;
                province: string | null;
                buyingMembers: number;
                memberRevenueShare: number | null;
                newMembers: number;
                pointsRedeemed: number;
            }[];
        };
        levels: {
            rows: ILevelCount[];
            upgrades: ILevelCount[];
        };
    }
}
