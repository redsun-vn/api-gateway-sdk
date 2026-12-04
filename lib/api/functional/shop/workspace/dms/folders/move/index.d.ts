import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../../libs/shared/src/types/common.type";
import type { IDmsCommon } from "../../../../../../../libs/shared/src/types/workspace-service/idms-common";
import type { IDmsLibrary } from "../../../../../../../libs/shared/src/types/workspace-service/idms-library";
export declare function moveFolder(connection: IConnection, id: IDmsCommon.Id, body: moveFolder.Input): Promise<moveFolder.Output>;
export declare namespace moveFolder {
    type Input = Resolved<IDmsLibrary.IMoveFolder>;
    type Output = Primitive<IResponse<IDmsLibrary.IFolder>>;
    const METADATA: {
        readonly method: "POST";
        readonly path: "/shop/workspace/dms/folders/:id/move";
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
    const path: (id: IDmsCommon.Id) => string;
}
