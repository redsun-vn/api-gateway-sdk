import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IAnalyticsLoyalty } from "../../../../../../libs/shared/src/types/analytics-service/ianalytics-loyalty.type";
import type { IResponse } from "../../../../../../libs/shared/src/types/common.type";
export declare function programOverview(connection: IConnection, query: programOverview.Query): Promise<programOverview.Output>;
export declare namespace programOverview {
    type Query = Resolved<IAnalyticsLoyalty.IProgramOverviewQuery>;
    type Output = Primitive<IResponse<IAnalyticsLoyalty.IProgramOverview>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/analytics/loyalty/program-overview";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: programOverview.Query) => string;
}
