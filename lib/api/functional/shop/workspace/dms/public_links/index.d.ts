import type { IConnection, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../libs/shared/src/types/common.type";
import type { IDmsCommon } from "../../../../../../libs/shared/src/types/workspace-service/idms-common";
import type { IDmsSharing } from "../../../../../../libs/shared/src/types/workspace-service/idms-sharing";
export declare function revokeLink(connection: IConnection, id: IDmsCommon.Id): Promise<revokeLink.Output>;
export declare namespace revokeLink {
    type Output = Primitive<IResponse<IDmsSharing.IRevoked>>;
    const METADATA: {
        readonly method: "DELETE";
        readonly path: "/shop/workspace/dms/public-links/:id";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (id: IDmsCommon.Id) => string;
}
