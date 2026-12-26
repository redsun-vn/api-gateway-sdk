import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../libs/shared/src/types/common.type";
import type { IAccountingChart } from "../../../../../../libs/shared/src/types/financial-service/accounting/accounting-chart.type";
import type { IAccounting } from "../../../../../../libs/shared/src/types/financial-service/accounting/accounting-common.type";
export declare function list(connection: IConnection, query: list.Query): Promise<list.Output>;
export declare namespace list {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Output = Primitive<IResponse<IAccountingChart.IRegimeChanges>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/chart-of-accounts/version-changes";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: list.Query) => string;
}
export declare function create(connection: IConnection, query: create.Query, data: create.Input): Promise<create.Output>;
export declare namespace create {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Input = Resolved<IAccountingChart.IRegimeChangeSave>;
    type Output = Primitive<IResponse<IAccountingChart.IRegimeChangeSaved>>;
    const METADATA: {
        readonly method: "POST";
        readonly path: "/shop/accounting/chart-of-accounts/version-changes";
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
    type Input = Resolved<IAccountingChart.IRegimeChangeSave>;
    type Output = Primitive<IResponse<IAccountingChart.IRegimeChangeSaved>>;
    const METADATA: {
        readonly method: "PUT";
        readonly path: "/shop/accounting/chart-of-accounts/version-changes/:id";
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
export declare function apply(connection: IConnection, id: string, query: apply.Query): Promise<apply.Output>;
export declare namespace apply {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Output = Primitive<IResponse<IAccountingChart.IRegimeChangeApplied>>;
    const METADATA: {
        readonly method: "PUT";
        readonly path: "/shop/accounting/chart-of-accounts/version-changes/:id/apply";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (id: string, query: apply.Query) => string;
}
export declare function cancel(connection: IConnection, id: string, query: cancel.Query): Promise<cancel.Output>;
export declare namespace cancel {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Output = Primitive<IResponse<IAccounting.IDone>>;
    const METADATA: {
        readonly method: "PUT";
        readonly path: "/shop/accounting/chart-of-accounts/version-changes/:id/cancel";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (id: string, query: cancel.Query) => string;
}
