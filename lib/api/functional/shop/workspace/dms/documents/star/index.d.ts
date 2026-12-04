import type { IConnection, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../../libs/shared/src/types/common.type";
import type { IDmsCommon } from "../../../../../../../libs/shared/src/types/workspace-service/idms-common";
import type { IDmsSharing } from "../../../../../../../libs/shared/src/types/workspace-service/idms-sharing";
export declare function star(connection: IConnection, id: IDmsCommon.Id): Promise<star.Output>;
export declare namespace star {
    type Output = Primitive<IResponse<IDmsSharing.IStarred>>;
    const METADATA: {
        readonly method: "PUT";
        readonly path: "/shop/workspace/dms/documents/:id/star";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (id: IDmsCommon.Id) => string;
}
export declare function unstar(connection: IConnection, id: IDmsCommon.Id): Promise<unstar.Output>;
export declare namespace unstar {
    type Output = Primitive<IResponse<IDmsSharing.IStarred>>;
    const METADATA: {
        readonly method: "DELETE";
        readonly path: "/shop/workspace/dms/documents/:id/star";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (id: IDmsCommon.Id) => string;
}
