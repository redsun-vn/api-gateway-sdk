import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../libs/shared/src/types/common.type";
import type { IMktOsCampaign } from "../../../../../../libs/shared/src/types/crm-service/imkt-os-campaign";
export declare function reorder(connection: IConnection, body: reorder.Input): Promise<reorder.Output>;
export declare namespace reorder {
    type Input = Resolved<IMktOsCampaign.IKindReorderRequest>;
    type Output = Primitive<IResponse<Array<IMktOsCampaign.IKind>>>;
    const METADATA: {
        readonly method: "PUT";
        readonly path: "/shop/mkt-os/campaign-kinds/order";
        readonly request: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: () => string;
}
