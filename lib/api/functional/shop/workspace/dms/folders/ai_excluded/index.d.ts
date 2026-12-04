import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../../libs/shared/src/types/common.type";
import type { IDmsCommon } from "../../../../../../../libs/shared/src/types/workspace-service/idms-common";
import type { IDmsLibrary } from "../../../../../../../libs/shared/src/types/workspace-service/idms-library";
export declare function setFolderAiExcluded(connection: IConnection, id: IDmsCommon.Id, body: setFolderAiExcluded.Input): Promise<setFolderAiExcluded.Output>;
export declare namespace setFolderAiExcluded {
    type Input = Resolved<IDmsCommon.ISetFlag>;
    type Output = Primitive<IResponse<IDmsLibrary.ISetFolderAiExcludedResult>>;
    const METADATA: {
        readonly method: "PUT";
        readonly path: "/shop/workspace/dms/folders/:id/ai-excluded";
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
