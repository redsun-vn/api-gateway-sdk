import type { IConnection, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../libs/shared/src/types/common.type";
import type { IDmsSettings } from "../../../../../../libs/shared/src/types/workspace-service/idms-settings";
export declare function getQuota(connection: IConnection): Promise<getQuota.Output>;
export declare namespace getQuota {
    type Output = Primitive<IResponse<IDmsSettings.IQuota>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/workspace/dms/quota";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: () => string;
}
