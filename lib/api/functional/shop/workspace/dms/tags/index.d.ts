import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../libs/shared/src/types/common.type";
import type { IDmsCommon } from "../../../../../../libs/shared/src/types/workspace-service/idms-common";
import type { IDmsTaxonomy } from "../../../../../../libs/shared/src/types/workspace-service/idms-taxonomy";
export declare function listTags(connection: IConnection, query: listTags.Query): Promise<listTags.Output>;
export declare namespace listTags {
    type Query = Resolved<IDmsTaxonomy.IListQuery>;
    type Output = Primitive<IResponse<Array<IDmsTaxonomy.IItem>>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/workspace/dms/tags";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: listTags.Query) => string;
}
export declare function createTag(connection: IConnection, body: createTag.Input): Promise<createTag.Output>;
export declare namespace createTag {
    type Input = Resolved<IDmsTaxonomy.ICreateTag>;
    type Output = Primitive<IResponse<IDmsTaxonomy.IItem>>;
    const METADATA: {
        readonly method: "POST";
        readonly path: "/shop/workspace/dms/tags";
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
export declare function updateTag(connection: IConnection, id: IDmsCommon.Id, body: updateTag.Input): Promise<updateTag.Output>;
export declare namespace updateTag {
    type Input = Resolved<IDmsTaxonomy.IUpdateTag>;
    type Output = Primitive<IResponse<IDmsTaxonomy.IItem>>;
    const METADATA: {
        readonly method: "PATCH";
        readonly path: "/shop/workspace/dms/tags/:id";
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
export declare function deleteTag(connection: IConnection, id: IDmsCommon.Id): Promise<deleteTag.Output>;
export declare namespace deleteTag {
    type Output = Primitive<IResponse<IDmsTaxonomy.IDeleted>>;
    const METADATA: {
        readonly method: "DELETE";
        readonly path: "/shop/workspace/dms/tags/:id";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (id: IDmsCommon.Id) => string;
}
