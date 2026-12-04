import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../../libs/shared/src/types/common.type";
import type { IDmsCommon } from "../../../../../../../libs/shared/src/types/workspace-service/idms-common";
import type { IDmsDocument } from "../../../../../../../libs/shared/src/types/workspace-service/idms-document";
export declare function setAiExcluded(connection: IConnection, id: IDmsCommon.Id, body: setAiExcluded.Input): Promise<setAiExcluded.Output>;
export declare namespace setAiExcluded {
    type Input = Resolved<IDmsCommon.ISetFlag>;
    type Output = Primitive<IResponse<IDmsDocument.IDetail>>;
    const METADATA: {
        readonly method: "PUT";
        readonly path: "/shop/workspace/dms/documents/:id/ai-excluded";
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
    const path: (id: IDmsCommon.Id) => string;
}
