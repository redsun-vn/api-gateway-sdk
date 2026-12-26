import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../libs/shared/src/types/common.type";
import type { IAccountingChart } from "../../../../../libs/shared/src/types/financial-service/accounting/accounting-chart.type";
import type { IAccounting } from "../../../../../libs/shared/src/types/financial-service/accounting/accounting-common.type";
export * as history from "./history";
export * as version_changes from "./version_changes";
export declare function list(connection: IConnection, query: list.Query): Promise<list.Output>;
export declare namespace list {
    type Query = Resolved<IAccountingChart.IDateQuery>;
    type Output = Primitive<IResponse<IAccountingChart.IList>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/chart-of-accounts";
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
    type Query = Resolved<IAccountingChart.IDateQuery>;
    type Output = Primitive<IResponse<Array<IAccountingChart.IOption>>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/chart-of-accounts/options";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: options.Query) => string;
}
export declare function $export(connection: IConnection, query: $export.Query): Promise<void>;
export declare namespace $export {
    type Query = Resolved<IAccountingChart.IDateQuery>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/chart-of-accounts/export";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: $export.Query) => string;
}
export declare function create(connection: IConnection, query: create.Query, data: create.Input): Promise<create.Output>;
export declare namespace create {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Input = Resolved<IAccountingChart.ICreate>;
    type Output = Primitive<IResponse<IAccountingChart.IAccount>>;
    const METADATA: {
        readonly method: "POST";
        readonly path: "/shop/accounting/chart-of-accounts";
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
    type Input = Resolved<IAccountingChart.IUpdate>;
    type Output = Primitive<IResponse<IAccountingChart.IAccount>>;
    const METADATA: {
        readonly method: "PUT";
        readonly path: "/shop/accounting/chart-of-accounts/:id";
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
        readonly path: "/shop/accounting/chart-of-accounts/:id";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (id: string, query: remove.Query) => string;
}
