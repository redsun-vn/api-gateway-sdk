import type { IConnection, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../libs/shared/src/types/common.type";
import type { IMktOsCampaign } from "../../../../../../libs/shared/src/types/crm-service/imkt-os-campaign";
export declare function detachChild(connection: IConnection, id: number, childId: number): Promise<detachChild.Output>;
export declare namespace detachChild {
    type Output = Primitive<IResponse<IMktOsCampaign.IDetachResponse>>;
    const METADATA: {
        readonly method: "DELETE";
        readonly path: "/shop/mkt-os/campaigns/:id/children/:childId";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (id: number, childId: number) => string;
}
