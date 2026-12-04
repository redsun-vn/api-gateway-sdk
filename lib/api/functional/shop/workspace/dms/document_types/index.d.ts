import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../libs/shared/src/types/common.type";
import type { IDmsCommon } from "../../../../../../libs/shared/src/types/workspace-service/idms-common";
import type { IDmsTaxonomy } from "../../../../../../libs/shared/src/types/workspace-service/idms-taxonomy";
export declare function listDocumentTypes(connection: IConnection, query: listDocumentTypes.Query): Promise<listDocumentTypes.Output>;
export declare namespace listDocumentTypes {
    type Query = Resolved<IDmsTaxonomy.IListQuery>;
    type Output = Primitive<IResponse<Array<IDmsTaxonomy.IItem>>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/workspace/dms/document-types";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: listDocumentTypes.Query) => string;
}
export declare function createDocumentType(connection: IConnection, body: createDocumentType.Input): Promise<createDocumentType.Output>;
export declare namespace createDocumentType {
    type Input = Resolved<IDmsTaxonomy.ICreateDocumentType>;
    type Output = Primitive<IResponse<IDmsTaxonomy.IItem>>;
    const METADATA: {
        readonly method: "POST";
        readonly path: "/shop/workspace/dms/document-types";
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
export declare function updateDocumentType(connection: IConnection, id: IDmsCommon.Id, body: updateDocumentType.Input): Promise<updateDocumentType.Output>;
export declare namespace updateDocumentType {
    type Input = Resolved<IDmsTaxonomy.IUpdateDocumentType>;
    type Output = Primitive<IResponse<IDmsTaxonomy.IItem>>;
    const METADATA: {
        readonly method: "PATCH";
        readonly path: "/shop/workspace/dms/document-types/:id";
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
export declare function deleteDocumentType(connection: IConnection, id: IDmsCommon.Id): Promise<deleteDocumentType.Output>;
export declare namespace deleteDocumentType {
    type Output = Primitive<IResponse<IDmsTaxonomy.IDeleted>>;
    const METADATA: {
        readonly method: "DELETE";
        readonly path: "/shop/workspace/dms/document-types/:id";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (id: IDmsCommon.Id) => string;
}
