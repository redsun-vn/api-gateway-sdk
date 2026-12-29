import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IQuery, IResponse, IResponsePagination } from "../../../../libs/shared/src/types/common.type";
import type { ITax } from "../../../../libs/shared/src/types/product-service/itax";
export * as periods from "./periods";
export declare function findAll(connection: IConnection, query: findAll.Query): Promise<findAll.Output>;
export declare namespace findAll {
    type Query = Resolved<IQuery>;
    type Output = Primitive<IResponse<IResponsePagination<ITax.IDetailTaxResponse>>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/taxes";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: findAll.Query) => string;
}
export declare function resolve(connection: IConnection, query: resolve.Query): Promise<resolve.Output>;
export declare namespace resolve {
    type Query = Resolved<ITax.IResolveTaxQuery>;
    type Output = Primitive<IResponse<ITax.IResolveTaxResponse>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/taxes/resolve";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: resolve.Query) => string;
}
export declare function findOne(connection: IConnection, id: string): Promise<findOne.Output>;
export declare namespace findOne {
    type Output = Primitive<IResponse<ITax.IDetailTaxResponse>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/taxes/:id";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (id: string) => string;
}
export declare function create(connection: IConnection, input: create.Input): Promise<create.Output>;
export declare namespace create {
    type Input = Resolved<ITax.ICreateTax>;
    type Output = Primitive<IResponse<ITax.IDetailTaxResponse>>;
    const METADATA: {
        readonly method: "POST";
        readonly path: "/shop/taxes";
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
export declare function update(connection: IConnection, id: string, input: update.Input): Promise<update.Output>;
export declare namespace update {
    type Input = Resolved<ITax.IUpdateTax>;
    type Output = Primitive<IResponse<ITax.IDetailTaxResponse>>;
    const METADATA: {
        readonly method: "PUT";
        readonly path: "/shop/taxes/:id";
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
    const path: (id: string) => string;
}
export declare function $delete(connection: IConnection, id: string): Promise<$delete.Output>;
export declare namespace $delete {
    type Output = Primitive<IResponse<false | true>>;
    const METADATA: {
        readonly method: "DELETE";
        readonly path: "/shop/taxes/:id";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (id: string) => string;
}
