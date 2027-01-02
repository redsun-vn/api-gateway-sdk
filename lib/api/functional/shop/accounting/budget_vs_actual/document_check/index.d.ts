import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../libs/shared/src/types/common.type";
import type { IAccountingBudget } from "../../../../../../libs/shared/src/types/financial-service/accounting/accounting-budget.type";
import type { IAccounting } from "../../../../../../libs/shared/src/types/financial-service/accounting/accounting-common.type";
export declare function checkDocument(connection: IConnection, query: checkDocument.Query, data: checkDocument.Input): Promise<checkDocument.Output>;
export declare namespace checkDocument {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Input = Resolved<IAccountingBudget.ICheck>;
    type Output = Primitive<IResponse<IAccountingBudget.ICheckAnswer>>;
    const METADATA: {
        readonly method: "POST";
        readonly path: "/shop/accounting/budget-vs-actual/document-check";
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
    const path: (query: checkDocument.Query) => string;
}
