import type { IConnection, Resolved } from "@nestia/fetcher";
import type { IAccountingBudget } from "../../../../../../libs/shared/src/types/financial-service/accounting/accounting-budget.type";
import type { IAccounting } from "../../../../../../libs/shared/src/types/financial-service/accounting/accounting-common.type";
export declare function exportList(connection: IConnection, query: exportList.Query): Promise<void>;
export declare namespace exportList {
    type Query = Resolved<IAccountingBudget.IListQuery>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/budgets/export";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: exportList.Query) => string;
}
export declare function exportOne(connection: IConnection, id: string, query: exportOne.Query): Promise<void>;
export declare namespace exportOne {
    type Query = Resolved<IAccounting.IScopeQuery>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/budgets/:id/export";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (id: string, query: exportOne.Query) => string;
}
