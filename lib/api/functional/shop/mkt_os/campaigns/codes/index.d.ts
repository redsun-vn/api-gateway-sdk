import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../libs/shared/src/types/common.type";
import type { IMktOsCampaign } from "../../../../../../libs/shared/src/types/crm-service/imkt-os-campaign";
export declare function attachCode(connection: IConnection, id: number, body: attachCode.Input): Promise<attachCode.Output>;
export declare namespace attachCode {
    type Input = Resolved<IMktOsCampaign.IAttachCodeRequest>;
    type Output = Primitive<IResponse<IMktOsCampaign.IAttachResponse>>;
    const METADATA: {
        readonly method: "POST";
        readonly path: "/shop/mkt-os/campaigns/:id/codes";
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
