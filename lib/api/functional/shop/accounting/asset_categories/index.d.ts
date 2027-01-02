import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../libs/shared/src/types/common.type";
import type { IAccountingAssetCategory } from "../../../../../libs/shared/src/types/financial-service/accounting/accounting-asset-category.type";
import type { IAccounting } from "../../../../../libs/shared/src/types/financial-service/accounting/accounting-common.type";
export declare function list(connection: IConnection, query: list.Query): Promise<list.Output>;
export declare namespace list {
    type Query = Resolved<IAccountingAssetCategory.IQuery>;
    type Output = Primitive<IResponse<IAccountingAssetCategory.IList>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/asset-categories";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: list.Query) => string;
}
export declare function history(connection: IConnection, query: history.Query): Promise<history.Output>;
export declare namespace history {
    type Query = Resolved<IAccounting.IPageQuery>;
    type Output = Primitive<IResponse<IAccounting.IChangeList>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/asset-categories/history";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: history.Query) => string;
}
export declare function options(connection: IConnection, query: options.Query): Promise<options.Output>;
export declare namespace options {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Output = Primitive<IResponse<IAccountingAssetCategory.IOptions>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/asset-categories/options";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: options.Query) => string;
}
export declare function create(connection: IConnection, query: create.Query, data: create.Input): Promise<create.Output>;
export declare namespace create {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Input = Resolved<IAccountingAssetCategory.ICreate>;
    type Output = Primitive<IResponse<IAccounting.ICreated>>;
    const METADATA: {
        readonly method: "POST";
        readonly path: "/shop/accounting/asset-categories";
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
    const path: (query: create.Query) => string;
}
export declare function update(connection: IConnection, id: string, query: update.Query, data: update.Input): Promise<update.Output>;
export declare namespace update {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Input = Resolved<Partial<IAccountingAssetCategory.ICreate>>;
    type Output = Primitive<IResponse<IAccounting.IDone>>;
    const METADATA: {
        readonly method: "PUT";
        readonly path: "/shop/accounting/asset-categories/:id";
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
    const path: (id: string, query: update.Query) => string;
}
export declare function remove(connection: IConnection, id: string, query: remove.Query): Promise<remove.Output>;
export declare namespace remove {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Output = Primitive<IResponse<IAccounting.IDone>>;
    const METADATA: {
        readonly method: "DELETE";
        readonly path: "/shop/accounting/asset-categories/:id";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (id: string, query: remove.Query) => string;
}
