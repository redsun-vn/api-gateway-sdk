import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../libs/shared/src/types/common.type";
import type { ICodeSequence } from "../../../../../libs/shared/src/types/shop-service/icustom-data";
export * as preview from "./preview";
export declare function list(connection: IConnection, query: list.Query): Promise<list.Output>;
export declare namespace list {
    type Query = Resolved<ICodeSequence.IListQuery>;
    type Output = Primitive<IResponse<Array<ICodeSequence.ISequence>>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/settings/code-sequences";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: list.Query) => string;
}
export declare function create(connection: IConnection, body: create.Input): Promise<create.Output>;
export declare namespace create {
    type Input = Resolved<ICodeSequence.ICreate>;
    type Output = Primitive<IResponse<ICodeSequence.ISequence>>;
    const METADATA: {
        readonly method: "POST";
        readonly path: "/shop/settings/code-sequences";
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
export declare function update(connection: IConnection, id: ICodeSequence.Id, body: update.Input): Promise<update.Output>;
export declare namespace update {
    type Input = Resolved<ICodeSequence.IUpdate>;
    type Output = Primitive<IResponse<ICodeSequence.ISequence>>;
    const METADATA: {
        readonly method: "PATCH";
        readonly path: "/shop/settings/code-sequences/:id";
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
    const path: (id: ICodeSequence.Id) => string;
}
export declare function remove(connection: IConnection, id: ICodeSequence.Id, query: remove.Query): Promise<remove.Output>;
export declare namespace remove {
    type Query = Resolved<ICodeSequence.IDeleteQuery>;
    type Output = Primitive<IResponse<ICodeSequence.ISequence>>;
    const METADATA: {
        readonly method: "DELETE";
        readonly path: "/shop/settings/code-sequences/:id";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (id: ICodeSequence.Id, query: remove.Query) => string;
}
