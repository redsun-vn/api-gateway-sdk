import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../libs/shared/src/types/common.type";
import type { IAccountingBudget } from "../../../../../../libs/shared/src/types/financial-service/accounting/accounting-budget.type";
export declare function previousYear(connection: IConnection, query: previousYear.Query): Promise<previousYear.Output>;
export declare namespace previousYear {
    type Query = Resolved<IAccountingBudget.IPreviousYearQuery>;
    type Output = Primitive<IResponse<IAccountingBudget.IPreviousYear>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/budgets/previous-year-actuals";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: previousYear.Query) => string;
}
