import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../libs/shared/src/types/common.type";
import type { IMktOsCampaignOptimization } from "../../../../../../libs/shared/src/types/crm-service/imkt-os-campaign-optimization";
export declare function optimizationOf(connection: IConnection, id: number, query: optimizationOf.Query): Promise<optimizationOf.Output>;
export declare namespace optimizationOf {
    type Query = Resolved<IMktOsCampaignOptimization.IQuery>;
    type Output = Primitive<IResponse<IMktOsCampaignOptimization.IResponse>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/mkt-os/campaigns/:id/optimization";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (id: number, query: optimizationOf.Query) => string;
}
