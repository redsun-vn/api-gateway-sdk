import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../libs/shared/src/types/common.type";
import type { IMktOsCampaign } from "../../../../../../libs/shared/src/types/crm-service/imkt-os-campaign";
export declare function activityLog(connection: IConnection, id: number, query: activityLog.Query): Promise<activityLog.Output>;
export declare namespace activityLog {
    type Query = Resolved<IMktOsCampaign.IPageQuery>;
    type Output = Primitive<IResponse<IMktOsCampaign.IActivityLogResponse>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/mkt-os/campaigns/:id/activity-log";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (id: number, query: activityLog.Query) => string;
}
