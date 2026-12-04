import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../libs/shared/src/types/common.type";
import type { IMktOsCampaign } from "../../../../../../libs/shared/src/types/crm-service/imkt-os-campaign";
export declare function leadLog(connection: IConnection, id: number, query: leadLog.Query): Promise<leadLog.Output>;
export declare namespace leadLog {
    type Query = Resolved<IMktOsCampaign.ILeadLogQuery>;
    type Output = Primitive<IResponse<IMktOsCampaign.ILeadLogResponse>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/mkt-os/campaigns/:id/lead-log";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (id: number, query: leadLog.Query) => string;
}
