import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../../libs/shared/src/types/common.type";
import type { IAccountingFinancialStatement } from "../../../../../../../libs/shared/src/types/financial-service/accounting/accounting-financial-statement.type";
export declare function breakdown(connection: IConnection, reportCode: string, lineCode: string, query: breakdown.Query): Promise<breakdown.Output>;
export declare namespace breakdown {
    type Query = Resolved<IAccountingFinancialStatement.IBreakdownQuery>;
    type Output = Primitive<IResponse<IAccountingFinancialStatement.IBreakdown>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/financial-statements/reports/:reportCode/lines/:lineCode/breakdown";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (reportCode: string, lineCode: string, query: breakdown.Query) => string;
}
