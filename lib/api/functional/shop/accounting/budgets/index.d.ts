import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../libs/shared/src/types/common.type";
import type { IAccountingBudget } from "../../../../../libs/shared/src/types/financial-service/accounting/accounting-budget.type";
import type { IAccounting } from "../../../../../libs/shared/src/types/financial-service/accounting/accounting-common.type";
export * as $export from "./$export";
export * as original_file from "./original_file";
export * as $import from "./$import";
export * as previous_year_actuals from "./previous_year_actuals";
export declare function list(connection: IConnection, query: list.Query): Promise<list.Output>;
export declare namespace list {
    type Query = Resolved<IAccountingBudget.IListQuery>;
    type Output = Primitive<IResponse<IAccountingBudget.IList>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/budgets";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: list.Query) => string;
}
export declare function detail(connection: IConnection, id: string, query: detail.Query): Promise<detail.Output>;
export declare namespace detail {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Output = Primitive<IResponse<IAccountingBudget.IDetail>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/budgets/:id";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (id: string, query: detail.Query) => string;
}
export declare function withdraw(connection: IConnection, id: string, query: withdraw.Query, data: withdraw.Input): Promise<withdraw.Output>;
export declare namespace withdraw {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Input = Resolved<IAccountingBudget.ISeen>;
    type Output = Primitive<IResponse<IAccountingBudget.ISaved>>;
    const METADATA: {
        readonly method: "PUT";
        readonly path: "/shop/accounting/budgets/:id/withdraw";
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
    const path: (id: string, query: withdraw.Query) => string;
}
export declare function create(connection: IConnection, query: create.Query, data: create.Input): Promise<create.Output>;
export declare namespace create {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Input = Resolved<IAccountingBudget.ICreate>;
    type Output = Primitive<IResponse<IAccountingBudget.ISaved>>;
    const METADATA: {
        readonly method: "POST";
        readonly path: "/shop/accounting/budgets";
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
    type Input = Resolved<IAccountingBudget.IUpdate>;
    type Output = Primitive<IResponse<IAccountingBudget.ISaved>>;
    const METADATA: {
        readonly method: "PUT";
        readonly path: "/shop/accounting/budgets/:id";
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
export declare function submit(connection: IConnection, id: string, query: submit.Query, data: submit.Input): Promise<submit.Output>;
export declare namespace submit {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Input = Resolved<IAccountingBudget.ISeen>;
    type Output = Primitive<IResponse<IAccountingBudget.ISaved>>;
    const METADATA: {
        readonly method: "PUT";
        readonly path: "/shop/accounting/budgets/:id/submit";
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
    const path: (id: string, query: submit.Query) => string;
}
export declare function approve(connection: IConnection, id: string, query: approve.Query, data: approve.Input): Promise<approve.Output>;
export declare namespace approve {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Input = Resolved<IAccountingBudget.IApprove>;
    type Output = Primitive<IResponse<IAccountingBudget.ISaved>>;
    const METADATA: {
        readonly method: "PUT";
        readonly path: "/shop/accounting/budgets/:id/approve";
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
    const path: (id: string, query: approve.Query) => string;
}
export declare function reject(connection: IConnection, id: string, query: reject.Query, data: reject.Input): Promise<reject.Output>;
export declare namespace reject {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Input = Resolved<IAccountingBudget.IRefuse>;
    type Output = Primitive<IResponse<IAccountingBudget.ISaved>>;
    const METADATA: {
        readonly method: "PUT";
        readonly path: "/shop/accounting/budgets/:id/reject";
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
    const path: (id: string, query: reject.Query) => string;
}
export declare function cancel(connection: IConnection, id: string, query: cancel.Query, data: cancel.Input): Promise<cancel.Output>;
export declare namespace cancel {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Input = Resolved<IAccountingBudget.ISeen>;
    type Output = Primitive<IResponse<IAccountingBudget.ISaved>>;
    const METADATA: {
        readonly method: "DELETE";
        readonly path: "/shop/accounting/budgets/:id";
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
    const path: (id: string, query: cancel.Query) => string;
}
