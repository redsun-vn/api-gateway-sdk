import { tags } from 'typia';
import { IResponsePagination } from '../common.type';
export declare namespace ILoyaltyPointGift {
    interface ICreate {
        product_id: number & tags.Type<'uint64'>;
        variant_id?: (number & tags.Type<'uint64'>) | null;
        points: number & tags.Type<'uint32'> & tags.Minimum<1>;
        min_level_id?: (number & tags.Type<'uint64'>) | null;
        active?: boolean;
    }
    interface IUpdate extends Partial<ICreate> {
    }
    interface IFindAllQuery {
        page?: number & tags.Type<'uint32'> & tags.Minimum<1>;
        limit?: number & tags.Type<'uint32'> & tags.Minimum<1> & tags.Maximum<100>;
        active?: boolean;
    }
    interface IResponse {
        id: number;
        shop_id: number;
        product_id: number;
        variant_id: number | null;
        points: number;
        min_level_id: number | null;
        active: boolean;
        createdAt: string;
        updatedAt: string;
    }
    interface IFindAllResult {
        data: IResponse[];
        total: number;
        activeCount: number;
    }
    interface IFindAllResponse extends IResponsePagination<IResponse> {
        activeCount: number;
    }
}
