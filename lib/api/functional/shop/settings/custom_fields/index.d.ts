import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../libs/shared/src/types/common.type";
import type { ICustomFieldDefinition } from "../../../../../libs/shared/src/types/shop-service/icustom-data";
export declare function list(connection: IConnection, query: list.Query): Promise<list.Output>;
export declare namespace list {
    type Query = Resolved<ICustomFieldDefinition.IListQuery>;
    type Output = Primitive<IResponse<Array<ICustomFieldDefinition.IDefinition>>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/settings/custom-fields";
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
    type Input = Resolved<ICustomFieldDefinition.ICreate>;
    type Output = Primitive<IResponse<ICustomFieldDefinition.IDefinition>>;
    const METADATA: {
        readonly method: "POST";
        readonly path: "/shop/settings/custom-fields";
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
export declare function update(connection: IConnection, id: ICustomFieldDefinition.Id, body: update.Input): Promise<update.Output>;
export declare namespace update {
    type Input = Resolved<ICustomFieldDefinition.IUpdate>;
    type Output = Primitive<IResponse<ICustomFieldDefinition.IDefinition>>;
    const METADATA: {
        readonly method: "PATCH";
        readonly path: "/shop/settings/custom-fields/:id";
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
    const path: (id: ICustomFieldDefinition.Id) => string;
}
export declare function remove(connection: IConnection, id: ICustomFieldDefinition.Id, query: remove.Query): Promise<remove.Output>;
export declare namespace remove {
    type Query = Resolved<ICustomFieldDefinition.IDeleteQuery>;
    type Output = Primitive<IResponse<ICustomFieldDefinition.IDefinition>>;
    const METADATA: {
        readonly method: "DELETE";
        readonly path: "/shop/settings/custom-fields/:id";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (id: ICustomFieldDefinition.Id, query: remove.Query) => string;
}
