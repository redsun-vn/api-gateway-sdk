import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../libs/shared/src/types/common.type";
import type { IAccountingCashFlow } from "../../../../../../libs/shared/src/types/financial-service/accounting/accounting-cash-flow.type";
export declare function findCategoryChanges(connection: IConnection, query: findCategoryChanges.Query): Promise<findCategoryChanges.Output>;
export declare namespace findCategoryChanges {
    type Query = Resolved<IAccountingCashFlow.ICategoryChangeQuery>;
    type Output = Primitive<IResponse<IAccountingCashFlow.ICategoryChangeList>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/cash-flow/category-changes";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: findCategoryChanges.Query) => string;
}
