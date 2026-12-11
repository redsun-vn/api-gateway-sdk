import { tags } from 'typia';
import { BaseResponse } from '../common.type';
import { ILoyaltyConfig } from './iloyalty-config';
import { ILoyaltyLevel } from './iloyalty-level';
export declare namespace IPointPartner {
    interface ICreate {
        active?: boolean;
        partner_id: string | number;
        totalPoints?: number;
        availablePoints?: number;
        loyalty_level_id?: string | number | null;
        expireDate?: string;
    }
    interface IUpdate {
        active?: boolean;
        totalPoints?: number;
        availablePoints?: number;
        loyalty_level_id?: string | number | null;
        expireDate?: string | number;
    }
    interface IResponse extends BaseResponse {
        shop_id?: string | number | null;
        active?: boolean | null;
        level?: ILoyaltyLevel.IResponse | null;
        partner_id: string | number;
        totalPoints: number;
        availablePoints: number;
        loyalty_level_id?: string | number | null;
        expireDate?: string | number | null;
        rankPoints?: number;
        rankPointsToKeep?: number | null;
        segment?: string | null;
        segmentScoredAt?: string | null;
        expiringPoints?: number;
        expiringAt?: string | null;
    }
    interface IQuickFiltersResult {
        expiring: {
            at: string;
            members: number;
            points: number;
        } | null;
        tierDrop: {
            reviewDate: string;
            members: number;
            rankMode: Exclude<ILoyaltyConfig.RankMode, 'LIFETIME'>;
            byLevel: {
                levelId: number;
                levelName: string;
                members: number;
            }[];
        } | null;
    }
    interface IBulkActive {
        pointPartnerIds: Array<number & tags.Type<'uint64'> & tags.Minimum<1>> & tags.MinItems<1> & tags.MaxItems<500>;
        active: boolean;
    }
    interface IBulkActiveResult {
        updated: number;
        unchanged: number;
    }
}
