import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../libs/shared/src/types/common.type";
import type { IMktOsCampaign } from "../../../../../../libs/shared/src/types/crm-service/imkt-os-campaign";
export declare function activityMetrics(connection: IConnection, id: number, query: activityMetrics.Query): Promise<activityMetrics.Output>;
export declare namespace activityMetrics {
    type Query = Resolved<IMktOsCampaign.IActivityMetricsQuery>;
    type Output = Primitive<IResponse<IMktOsCampaign.IActivityMetrics>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/mkt-os/campaigns/:id/activity-metrics";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (id: number, query: activityMetrics.Query) => string;
}
