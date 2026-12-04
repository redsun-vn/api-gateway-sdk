import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../libs/shared/src/types/common.type";
import type { IMktOsCampaign } from "../../../../../../libs/shared/src/types/crm-service/imkt-os-campaign";
export declare function claim(connection: IConnection, codeId: number, body: claim.Input): Promise<claim.Output>;
export declare namespace claim {
    type Input = Resolved<IMktOsCampaign.IClaimRequest>;
    type Output = Primitive<IResponse<IMktOsCampaign.ICodeState>>;
    const METADATA: {
        readonly method: "POST";
        readonly path: "/shop/mkt-os/marketing-campaigns/detected-codes/:codeId/claim";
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
    const path: (codeId: number) => string;
}
