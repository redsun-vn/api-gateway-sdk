import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../../libs/shared/src/types/common.type";
import type { IDmsSharing } from "../../../../../../../libs/shared/src/types/workspace-service/idms-sharing";
export declare function rebuildStatus(connection: IConnection, query: rebuildStatus.Query): Promise<rebuildStatus.Output>;
export declare namespace rebuildStatus {
    type Query = Resolved<IDmsSharing.IRebuildStatusQuery>;
    type Output = Primitive<IResponse<IDmsSharing.IRebuildStatus>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/workspace/dms/shares/rebuild-status";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: rebuildStatus.Query) => string;
}
