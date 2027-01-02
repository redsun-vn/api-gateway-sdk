import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../libs/shared/src/types/common.type";
import type { IAccountingPrepaidExpense } from "../../../../../../libs/shared/src/types/financial-service/accounting/accounting-prepaid-expense.type";
export declare function sources(connection: IConnection, query: sources.Query): Promise<sources.Output>;
export declare namespace sources {
    type Query = Resolved<IAccountingPrepaidExpense.ISourceQuery>;
    type Output = Primitive<IResponse<IAccountingPrepaidExpense.ISourceList>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/prepaid-expenses/source-documents";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: sources.Query) => string;
}
