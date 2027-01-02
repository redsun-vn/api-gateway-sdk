import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../libs/shared/src/types/common.type";
import type { IAccountingBudget } from "../../../../../libs/shared/src/types/financial-service/accounting/accounting-budget.type";
export * as document_check from "./document_check";
export declare function usage(connection: IConnection, query: usage.Query): Promise<usage.Output>;
export declare namespace usage {
    type Query = Resolved<IAccountingBudget.IUsageQuery>;
    type Output = Primitive<IResponse<IAccountingBudget.IUsageAnswer>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/budget-vs-actual";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: usage.Query) => string;
}
export declare function $export(connection: IConnection, query: $export.Query): Promise<void>;
export declare namespace $export {
    type Query = Resolved<IAccountingBudget.IUsageQuery>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/budget-vs-actual/export";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: $export.Query) => string;
}
export declare function commitments(connection: IConnection, query: commitments.Query): Promise<commitments.Output>;
export declare namespace commitments {
    type Query = Resolved<IAccountingBudget.IDrillQuery>;
    type Output = Primitive<IResponse<IAccountingBudget.IDrill>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/budget-vs-actual/commitments";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: commitments.Query) => string;
}
export declare function actuals(connection: IConnection, query: actuals.Query): Promise<actuals.Output>;
export declare namespace actuals {
    type Query = Resolved<IAccountingBudget.IDrillQuery>;
    type Output = Primitive<IResponse<IAccountingBudget.IDrill>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/budget-vs-actual/actuals";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: actuals.Query) => string;
}
