import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../libs/shared/src/types/common.type";
import type { IMktOsCampaign } from "../../../../../../libs/shared/src/types/crm-service/imkt-os-campaign";
export declare function renameCode(connection: IConnection, id: number, body: renameCode.Input): Promise<renameCode.Output>;
export declare namespace renameCode {
    type Input = Resolved<IMktOsCampaign.IRenameCodeRequest>;
    type Output = Primitive<IResponse<IMktOsCampaign.ICodeState>>;
    const METADATA: {
        readonly method: "PUT";
        readonly path: "/shop/mkt-os/campaigns/:id/code";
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
    const path: (id: number) => string;
}
