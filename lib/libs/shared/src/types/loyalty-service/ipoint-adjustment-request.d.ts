import { tags } from 'typia';
export declare namespace IPointAdjustmentRequest {
    type ReasonCode = 'MISSED_ORDER_POINTS' | 'APOLOGY_GIFT' | 'FIX_INPUT_ERROR' | 'OTHER';
    type Status = 'PENDING' | 'APPROVED' | 'REJECTED';
    interface IAdjust {
        pointPartnerIds: Array<number & tags.Type<'uint64'>> & tags.MinItems<1>;
        points: number & tags.Type<'int64'>;
        reasonCode: ReasonCode;
        reasonText?: (string & tags.MaxLength<255>) | null;
    }
    interface IAdjustResult {
        applied: number;
        pending: number;
        requestIds: number[];
    }
    interface IFindAllQuery {
        status?: Status;
        page?: number & tags.Type<'uint32'> & tags.Minimum<1>;
        limit?: number & tags.Type<'uint32'> & tags.Minimum<1> & tags.Maximum<100>;
    }
    interface IReject {
        note?: (string & tags.MaxLength<255>) | null;
    }
    interface IResponse {
        id: number;
        shopId: number;
        pointPartnerId: number;
        batchId: string | null;
        points: number;
        reasonCode: string;
        reasonText: string | null;
        status: string;
        requestedBy: number;
        reviewedBy: number | null;
        reviewedAt: string | null;
        reviewNote: string | null;
        selfApproved?: boolean;
        createdAt: string;
        partnerName?: string | null;
        partnerPhone?: string | null;
    }
    interface IFindAllResult {
        data: IResponse[];
        total: number;
    }
}
