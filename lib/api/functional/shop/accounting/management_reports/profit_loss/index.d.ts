import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../libs/shared/src/types/common.type";
import type { IAccountingManagementReport } from "../../../../../../libs/shared/src/types/financial-service/accounting/accounting-management-report.type";
export * as $export from "./$export";
export * as print from "./print";
export * as drill_down from "./drill_down";
export declare function profitLoss(connection: IConnection, query: profitLoss.Query): Promise<profitLoss.Output>;
export declare namespace profitLoss {
    type Query = Resolved<IAccountingManagementReport.IQuery>;
    type Output = Primitive<IResponse<IAccountingManagementReport.IAnswer>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/management-reports/profit-loss";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: profitLoss.Query) => string;
}
