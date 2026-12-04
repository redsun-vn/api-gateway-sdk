import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../libs/shared/src/types/common.type";
import type { IMktOsCampaign } from "../../../../../../libs/shared/src/types/crm-service/imkt-os-campaign";
export declare function resultsOf(connection: IConnection, query: resultsOf.Query): Promise<resultsOf.Output>;
export declare namespace resultsOf {
    type Query = Resolved<IMktOsCampaign.IResultsQuery>;
    type Output = Primitive<IResponse<IMktOsCampaign.IResultsResponse>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/mkt-os/marketing-campaigns/results";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: resultsOf.Query) => string;
}
