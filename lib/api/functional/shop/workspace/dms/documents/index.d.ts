import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../libs/shared/src/types/common.type";
import type { IDmsCommon } from "../../../../../../libs/shared/src/types/workspace-service/idms-common";
import type { IDmsDocument } from "../../../../../../libs/shared/src/types/workspace-service/idms-document";
import type { IDmsSearch } from "../../../../../../libs/shared/src/types/workspace-service/idms-search";
import type { IDmsSharing } from "../../../../../../libs/shared/src/types/workspace-service/idms-sharing";
export * as ai_excluded from "./ai_excluded";
export * as retry_extraction from "./retry_extraction";
export * as events from "./events";
export * as star from "./star";
export * as search from "./search";
export * as public_links from "./public_links";
export * as url from "./url";
export * as versions from "./versions";
export declare function list(connection: IConnection, query: list.Query): Promise<list.Output>;
export declare namespace list {
    type Query = Resolved<IDmsDocument.IListQuery>;
    type Output = Primitive<IResponse<IDmsDocument.IPage>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/workspace/dms/documents";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: list.Query) => string;
}
export declare function get(connection: IConnection, id: IDmsCommon.Id): Promise<get.Output>;
export declare namespace get {
    type Output = Primitive<IResponse<IDmsDocument.IDetail>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/workspace/dms/documents/:id";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (id: IDmsCommon.Id) => string;
}
export declare function update(connection: IConnection, id: IDmsCommon.Id, body: update.Input): Promise<update.Output>;
export declare namespace update {
    type Input = Resolved<IDmsDocument.IMetadata>;
    type Output = Primitive<IResponse<IDmsDocument.IDetail>>;
    const METADATA: {
        readonly method: "PATCH";
        readonly path: "/shop/workspace/dms/documents/:id";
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
export declare function bulk(connection: IConnection, body: bulk.Input): Promise<bulk.Output>;
export declare namespace bulk {
    type Input = Resolved<IDmsDocument.IBulkUpdate>;
    type Output = Primitive<IResponse<IDmsDocument.IBulkResult>>;
    const METADATA: {
        readonly method: "POST";
        readonly path: "/shop/workspace/dms/documents/bulk";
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
export declare function move(connection: IConnection, id: IDmsCommon.Id, body: move.Input): Promise<move.Output>;
export declare namespace move {
    type Input = Resolved<IDmsDocument.IMove>;
    type Output = Primitive<IResponse<IDmsDocument.IDetail>>;
    const METADATA: {
        readonly method: "POST";
        readonly path: "/shop/workspace/dms/documents/:id/move";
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
export declare function trash(connection: IConnection, id: IDmsCommon.Id, query: trash.Query): Promise<trash.Output>;
export declare namespace trash {
    type Query = Resolved<IDmsSharing.ITrashQuery>;
    type Output = Primitive<IResponse<IDmsDocument.IDetail>>;
    const METADATA: {
        readonly method: "DELETE";
        readonly path: "/shop/workspace/dms/documents/:id";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (id: IDmsCommon.Id, query: trash.Query) => string;
}
export declare function restore(connection: IConnection, id: IDmsCommon.Id): Promise<restore.Output>;
export declare namespace restore {
    type Output = Primitive<IResponse<IDmsDocument.IDetail>>;
    const METADATA: {
        readonly method: "POST";
        readonly path: "/shop/workspace/dms/documents/:id/restore";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 201;
    };
    const path: (id: IDmsCommon.Id) => string;
}
export declare function purge(connection: IConnection, id: IDmsCommon.Id): Promise<purge.Output>;
export declare namespace purge {
    type Output = Primitive<IResponse<IDmsSharing.IPurgeResult>>;
    const METADATA: {
        readonly method: "DELETE";
        readonly path: "/shop/workspace/dms/documents/:id/purge";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (id: IDmsCommon.Id) => string;
}
export declare function archive(connection: IConnection, id: IDmsCommon.Id): Promise<archive.Output>;
export declare namespace archive {
    type Output = Primitive<IResponse<IDmsDocument.IDetail>>;
    const METADATA: {
        readonly method: "POST";
        readonly path: "/shop/workspace/dms/documents/:id/archive";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 201;
    };
    const path: (id: IDmsCommon.Id) => string;
}
export declare function unarchive(connection: IConnection, id: IDmsCommon.Id, body: unarchive.Input): Promise<unarchive.Output>;
export declare namespace unarchive {
    type Input = Resolved<IDmsSharing.IUnarchive>;
    type Output = Primitive<IResponse<IDmsDocument.IDetail>>;
    const METADATA: {
        readonly method: "POST";
        readonly path: "/shop/workspace/dms/documents/:id/unarchive";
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
export declare function similar(connection: IConnection, id: IDmsCommon.Id, query: similar.Query): Promise<similar.Output>;
export declare namespace similar {
    type Query = Resolved<IDmsSearch.ISimilarQuery>;
    type Output = Primitive<IResponse<IDmsSearch.ISimilar>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/workspace/dms/documents/:id/similar";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (id: IDmsCommon.Id, query: similar.Query) => string;
}
export declare function createDocument(connection: IConnection, query: createDocument.Query): Promise<createDocument.Output>;
export declare namespace createDocument {
    type Query = Resolved<IDmsDocument.IUploadQuery>;
    type Output = Primitive<IResponse<IDmsDocument.IDetail>>;
    const METADATA: {
        readonly method: "POST";
        readonly path: "/shop/workspace/dms/documents";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 201;
    };
    const path: (query: createDocument.Query) => string;
}
