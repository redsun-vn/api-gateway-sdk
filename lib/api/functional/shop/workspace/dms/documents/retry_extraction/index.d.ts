import type { IConnection, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../../libs/shared/src/types/common.type";
import type { IDmsCommon } from "../../../../../../../libs/shared/src/types/workspace-service/idms-common";
import type { IDmsDocument } from "../../../../../../../libs/shared/src/types/workspace-service/idms-document";
export declare function retryExtraction(connection: IConnection, id: IDmsCommon.Id): Promise<retryExtraction.Output>;
export declare namespace retryExtraction {
    type Output = Primitive<IResponse<IDmsDocument.IDetail>>;
    const METADATA: {
        readonly method: "POST";
        readonly path: "/shop/workspace/dms/documents/:id/retry-extraction";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 201;
    };
    const path: (id: IDmsCommon.Id) => string;
}
