import type { IConnection, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../libs/shared/src/types/common.type";
import type { IDmsSharing } from "../../../../../../libs/shared/src/types/workspace-service/idms-sharing";
export declare function embeddingStatus(connection: IConnection): Promise<embeddingStatus.Output>;
export declare namespace embeddingStatus {
    type Output = Primitive<IResponse<IDmsSharing.IEmbeddingStatus>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/workspace/dms/embedding-status";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: () => string;
}
