import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../libs/shared/src/types/common.type";
import type { IDmsCommon } from "../../../../../../libs/shared/src/types/workspace-service/idms-common";
import type { IDmsLibrary } from "../../../../../../libs/shared/src/types/workspace-service/idms-library";
export * as move from "./move";
export * as ai_excluded from "./ai_excluded";
export * as restore from "./restore";
export declare function tree(connection: IConnection, query: tree.Query): Promise<tree.Output>;
export declare namespace tree {
    type Query = Resolved<IDmsLibrary.IFolderTreeQuery>;
    type Output = Primitive<IResponse<Array<IDmsLibrary.IFolder>>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/workspace/dms/folders/tree";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: tree.Query) => string;
}
export declare function createFolder(connection: IConnection, body: createFolder.Input): Promise<createFolder.Output>;
export declare namespace createFolder {
    type Input = Resolved<IDmsLibrary.ICreateFolder>;
    type Output = Primitive<IResponse<IDmsLibrary.IFolder>>;
    const METADATA: {
        readonly method: "POST";
        readonly path: "/shop/workspace/dms/folders";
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
    const path: () => string;
}
export declare function renameFolder(connection: IConnection, id: IDmsCommon.Id, body: renameFolder.Input): Promise<renameFolder.Output>;
export declare namespace renameFolder {
    type Input = Resolved<IDmsLibrary.IRenameFolder>;
    type Output = Primitive<IResponse<IDmsLibrary.IFolder>>;
    const METADATA: {
        readonly method: "PATCH";
        readonly path: "/shop/workspace/dms/folders/:id";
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
export declare function trashFolder(connection: IConnection, id: IDmsCommon.Id): Promise<trashFolder.Output>;
export declare namespace trashFolder {
    type Output = Primitive<IResponse<IDmsLibrary.ITrashFolderResult>>;
    const METADATA: {
        readonly method: "DELETE";
        readonly path: "/shop/workspace/dms/folders/:id";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (id: IDmsCommon.Id) => string;
}
