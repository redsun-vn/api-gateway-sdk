import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../../libs/shared/src/types/common.type";
import type { IAccountingManagementReport } from "../../../../../../../libs/shared/src/types/financial-service/accounting/accounting-management-report.type";
export declare function printProfitLoss(connection: IConnection, query: printProfitLoss.Query): Promise<printProfitLoss.Output>;
export declare namespace printProfitLoss {
    type Query = Resolved<IAccountingManagementReport.IQuery>;
    type Output = Primitive<IResponse<IAccountingManagementReport.ISheet>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/management-reports/profit-loss/print";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: printProfitLoss.Query) => string;
}
