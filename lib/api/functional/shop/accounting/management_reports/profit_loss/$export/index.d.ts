import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../../libs/shared/src/types/common.type";
import type { IAccountingManagementReport } from "../../../../../../../libs/shared/src/types/financial-service/accounting/accounting-management-report.type";
export declare function exportProfitLoss(connection: IConnection, query: exportProfitLoss.Query): Promise<exportProfitLoss.Output>;
export declare namespace exportProfitLoss {
    type Query = Resolved<IAccountingManagementReport.IQuery>;
    type Output = Primitive<IResponse<IAccountingManagementReport.ISheet>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/management-reports/profit-loss/export";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: exportProfitLoss.Query) => string;
}
