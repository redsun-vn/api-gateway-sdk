import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../libs/shared/src/types/common.type";
import type { IAccounting } from "../../../../../libs/shared/src/types/financial-service/accounting/accounting-common.type";
import type { IAccountingMoneySource } from "../../../../../libs/shared/src/types/financial-service/accounting/accounting-money-source.type";
export * as keepers from "./keepers";
export * as keeper_changes from "./keeper_changes";
export declare function list(connection: IConnection, query: list.Query): Promise<list.Output>;
export declare namespace list {
    type Query = Resolved<IAccountingMoneySource.IQuery>;
    type Output = Primitive<IResponse<IAccountingMoneySource.IList>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/money-sources";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: list.Query) => string;
}
export declare function options(connection: IConnection, query: options.Query): Promise<options.Output>;
export declare namespace options {
    type Query = Resolved<IAccountingMoneySource.IOptionQuery>;
    type Output = Primitive<IResponse<Array<IAccountingMoneySource.IOption>>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/money-sources/options";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: options.Query) => string;
}
export declare function detail(connection: IConnection, id: string, query: detail.Query): Promise<detail.Output>;
export declare namespace detail {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Output = Primitive<IResponse<IAccountingMoneySource.IDetail>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/money-sources/:id";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (id: string, query: detail.Query) => string;
}
export declare function create(connection: IConnection, query: create.Query, data: create.Input): Promise<create.Output>;
export declare namespace create {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Input = Resolved<IAccountingMoneySource.ICreate>;
    type Output = Primitive<IResponse<IAccountingMoneySource.ISaved>>;
    const METADATA: {
        readonly method: "POST";
        readonly path: "/shop/accounting/money-sources";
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
    type Input = Resolved<IAccountingMoneySource.IUpdate>;
    type Output = Primitive<IResponse<IAccountingMoneySource.ISaved>>;
    const METADATA: {
        readonly method: "PUT";
        readonly path: "/shop/accounting/money-sources/:id";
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
