import type { IConnection, Primitive, Resolved } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../libs/shared/src/types/common.type";
import type { IDmsCommon } from "../../../../../../libs/shared/src/types/workspace-service/idms-common";
import type { IDmsTaxonomy } from "../../../../../../libs/shared/src/types/workspace-service/idms-taxonomy";
export declare function list(connection: IConnection): Promise<list.Output>;
export declare namespace list {
    type Output = Primitive<IResponse<Array<IDmsTaxonomy.IRule>>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/workspace/dms/match-rules";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: () => string;
}
export declare function create(connection: IConnection, body: create.Input): Promise<create.Output>;
export declare namespace create {
    type Input = Resolved<IDmsTaxonomy.ICreateRule>;
    type Output = Primitive<IResponse<IDmsTaxonomy.IRule>>;
    const METADATA: {
        readonly method: "POST";
        readonly path: "/shop/workspace/dms/match-rules";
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
export declare function update(connection: IConnection, id: IDmsCommon.Id, body: update.Input): Promise<update.Output>;
export declare namespace update {
    type Input = Resolved<Partial<IDmsTaxonomy.ICreateRule>>;
    type Output = Primitive<IResponse<IDmsTaxonomy.IRule>>;
    const METADATA: {
        readonly method: "PATCH";
        readonly path: "/shop/workspace/dms/match-rules/:id";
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
export declare function remove(connection: IConnection, id: IDmsCommon.Id): Promise<remove.Output>;
export declare namespace remove {
    type Output = Primitive<IResponse<IDmsTaxonomy.IDeleted>>;
    const METADATA: {
        readonly method: "DELETE";
        readonly path: "/shop/workspace/dms/match-rules/:id";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (id: IDmsCommon.Id) => string;
}
