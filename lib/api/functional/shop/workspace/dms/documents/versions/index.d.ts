import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../../libs/shared/src/types/common.type";
import type { IDmsCommon } from "../../../../../../../libs/shared/src/types/workspace-service/idms-common";
import type { IDmsDocument } from "../../../../../../../libs/shared/src/types/workspace-service/idms-document";
export declare function createVersion(connection: IConnection, id: IDmsCommon.Id, query: createVersion.Query): Promise<createVersion.Output>;
export declare namespace createVersion {
    type Query = Resolved<IDmsDocument.IUploadQuery>;
    type Output = Primitive<IResponse<IDmsDocument.IVersionResult>>;
    const METADATA: {
        readonly method: "POST";
        readonly path: "/shop/workspace/dms/documents/:id/versions";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 201;
    };
    const path: (id: IDmsCommon.Id, query: createVersion.Query) => string;
}
export declare function list(connection: IConnection, id: IDmsCommon.Id): Promise<list.Output>;
export declare namespace list {
    type Output = Primitive<IResponse<Array<IDmsDocument.IVersionRow>>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/workspace/dms/documents/:id/versions";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (id: IDmsCommon.Id) => string;
}
export declare function restore(connection: IConnection, id: IDmsCommon.Id, versionId: IDmsCommon.Id): Promise<restore.Output>;
export declare namespace restore {
    type Output = Primitive<IResponse<IDmsDocument.IVersionResult>>;
    const METADATA: {
        readonly method: "POST";
        readonly path: "/shop/workspace/dms/documents/:id/versions/:versionId/restore";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 201;
    };
    const path: (id: IDmsCommon.Id, versionId: IDmsCommon.Id) => string;
}
