import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../libs/shared/src/types/common.type";
import type { IMktOsCampaign } from "../../../../../../libs/shared/src/types/crm-service/imkt-os-campaign";
export * as manual_spend from "./manual_spend";
export declare function attachAdCampaign(connection: IConnection, id: number, body: attachAdCampaign.Input): Promise<attachAdCampaign.Output>;
export declare namespace attachAdCampaign {
    type Input = Resolved<IMktOsCampaign.IAttachAdCampaignRequest>;
    type Output = Primitive<IResponse<IMktOsCampaign.IAttachResponse>>;
    const METADATA: {
        readonly method: "POST";
        readonly path: "/shop/mkt-os/campaigns/:id/ad-campaigns";
        readonly request: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 201;
    };
    const path: (id: number) => string;
}
