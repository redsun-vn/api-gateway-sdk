import { tags } from 'typia';
import { BaseResponse } from '../common.type';
export declare namespace ILoyaltyConfig {
    type RankMode = 'LIFETIME' | 'ROLLING_12M' | 'CALENDAR_YEAR';
    type PointExpiryMode = 'NONE' | 'MONTH_END_12M' | 'YEAR_END';
    interface ISegmentThresholds {
        segmentRunHour?: number;
        segmentNewDays?: number;
        segmentDormantDays?: number;
        segmentChurnCadenceMultiplier?: number;
        segmentAttentionDropPct?: number;
        segmentUpgradeGapPct?: number;
        segmentLoyalOrdersPerMonth?: number;
        segmentLoyalTopSpendPct?: number;
        activeMemberDays?: number;
    }
    interface IResponse extends BaseResponse, ISegmentThresholds {
        shop_id: number | string;
        active: boolean;
        isAutoApply: boolean;
        pointConversionRate: number;
        moneyConversionRate: number;
        rankMode?: RankMode;
        rankReviewDate?: string;
        pointExpiryMode?: PointExpiryMode;
        pointExpiryEnabledAt?: string | null;
        adjustApprovalThreshold?: number;
    }
    interface ICreate {
        active?: boolean;
        isAutoApply?: boolean;
        pointConversionRate?: number;
        moneyConversionRate?: number;
        rankMode?: RankMode;
        rankReviewDate?: string & tags.Pattern<'^(0[1-9]|1[0-2])-(0[1-9]|[12][0-9]|3[01])$'>;
        pointExpiryMode?: PointExpiryMode;
        adjustApprovalThreshold?: number & tags.Type<'uint32'>;
    }
    type IUpdate = Partial<ICreate>;
}
