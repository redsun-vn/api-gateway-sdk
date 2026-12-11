import type { IConnection, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../../libs/shared/src/types/common.type";
import type { IMktOsCampaign } from "../../../../../../../libs/shared/src/types/crm-service/imkt-os-campaign";
export declare function revokeWebhook(connection: IConnection, id: number): Promise<revokeWebhook.Output>;
export declare namespace revokeWebhook {
    type Output = Primitive<IResponse<IMktOsCampaign.IWebhook>>;
    const METADATA: {
        readonly method: "POST";
        readonly path: "/shop/mkt-os/campaigns/:id/webhook/revoke";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 201;
    };
    const path: (id: number) => string;
}
