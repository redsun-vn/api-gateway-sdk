import type { IConnection, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../../libs/shared/src/types/common.type";
import type { IDmsCommon } from "../../../../../../../libs/shared/src/types/workspace-service/idms-common";
import type { IDmsSharing } from "../../../../../../../libs/shared/src/types/workspace-service/idms-sharing";
export declare function restoreFolder(connection: IConnection, id: IDmsCommon.Id): Promise<restoreFolder.Output>;
export declare namespace restoreFolder {
    type Output = Primitive<IResponse<IDmsSharing.IRestoreFolderResult>>;
    const METADATA: {
        readonly method: "POST";
        readonly path: "/shop/workspace/dms/folders/:id/restore";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 201;
    };
    const path: (id: IDmsCommon.Id) => string;
}
