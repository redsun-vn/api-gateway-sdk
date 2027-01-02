import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../../libs/shared/src/types/common.type";
import type { IAccountingManagementReport } from "../../../../../../../libs/shared/src/types/financial-service/accounting/accounting-management-report.type";
export declare function drillDown(connection: IConnection, query: drillDown.Query): Promise<drillDown.Output>;
export declare namespace drillDown {
    type Query = Resolved<IAccountingManagementReport.IDrillQuery>;
    type Output = Primitive<IResponse<IAccountingManagementReport.IDrill>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/management-reports/profit-loss/drill-down";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: drillDown.Query) => string;
}
