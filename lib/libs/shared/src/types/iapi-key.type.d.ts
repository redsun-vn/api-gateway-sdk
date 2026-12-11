import { BaseResponse } from './common.type';
import { IShop } from './ishop';
export declare namespace IApiKey {
    type Scope = 'all' | 'lead_ingest';
    interface ICreate {
        name: string;
    }
    interface IUpdate {
        active?: boolean;
        name?: string;
    }
    interface IResponse extends BaseResponse {
        shop_id: number | string;
        apiKey: string;
        name: string;
        active: boolean;
        scope?: Scope;
        campaign_id?: number | string | null;
        team_id?: number | string | null;
        pipeline_id?: number | string | null;
        shop?: IShop.IShopResponse;
    }
    interface ILeadIngestListItem {
        id: string;
        name: string;
        masked_key: string;
        active: boolean;
        scope: 'lead_ingest';
        createdAt: string;
    }
    interface IAdminCreate {
        name: string;
    }
    interface IAdminUpdate {
        active?: boolean;
        name?: string;
    }
    interface IAdminResponse extends BaseResponse {
        apiKey: string;
        name: string;
        active: boolean;
    }
}
