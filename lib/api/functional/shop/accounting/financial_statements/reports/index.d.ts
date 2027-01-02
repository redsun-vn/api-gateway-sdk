import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../libs/shared/src/types/common.type";
import type { IAccountingFinancialStatement } from "../../../../../../libs/shared/src/types/financial-service/accounting/accounting-financial-statement.type";
export * as lines from "./lines";
export declare function report(connection: IConnection, reportCode: string, query: report.Query): Promise<report.Output>;
export declare namespace report {
    type Query = Resolved<IAccountingFinancialStatement.IReportQuery>;
    type Output = Primitive<IResponse<IAccountingFinancialStatement.IReport>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/financial-statements/reports/:reportCode";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (reportCode: string, query: report.Query) => string;
}
