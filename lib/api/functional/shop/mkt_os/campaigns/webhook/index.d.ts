import type { IConnection, Primitive, Resolved } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../libs/shared/src/types/common.type";
import type { IMktOsCampaign } from "../../../../../../libs/shared/src/types/crm-service/imkt-os-campaign";
export * as regenerate from "./regenerate";
export * as revoke from "./revoke";
export declare function webhookOf(connection: IConnection, id: number): Promise<webhookOf.Output>;
export declare namespace webhookOf {
    type Output = Primitive<IResponse<IMktOsCampaign.IWebhook>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/mkt-os/campaigns/:id/webhook";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (id: number) => string;
}
export declare function issueWebhook(connection: IConnection, id: number, body: issueWebhook.Input): Promise<issueWebhook.Output>;
export declare namespace issueWebhook {
    type Input = Resolved<IMktOsCampaign.IWebhookIssue>;
    type Output = Primitive<IResponse<IMktOsCampaign.IWebhook>>;
    const METADATA: {
        readonly method: "POST";
        readonly path: "/shop/mkt-os/campaigns/:id/webhook";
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
