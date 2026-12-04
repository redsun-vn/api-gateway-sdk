import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../../libs/shared/src/types/common.type";
import type { IMktOsCampaign } from "../../../../../../../libs/shared/src/types/crm-service/imkt-os-campaign";
export declare function enter(connection: IConnection, id: number, childId: number, body: enter.Input): Promise<enter.Output>;
export declare namespace enter {
    type Input = Resolved<IMktOsCampaign.IManualSpendRequest>;
    type Output = Primitive<IResponse<IMktOsCampaign.IManualSpendResponse>>;
    const METADATA: {
        readonly method: "POST";
        readonly path: "/shop/mkt-os/campaigns/:id/ad-campaigns/:childId/manual-spend";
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
    const path: (id: number, childId: number) => string;
}
