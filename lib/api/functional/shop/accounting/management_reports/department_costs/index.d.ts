import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../libs/shared/src/types/common.type";
import type { IAccountingManagementReport } from "../../../../../../libs/shared/src/types/financial-service/accounting/accounting-management-report.type";
export declare function departmentCosts(connection: IConnection, query: departmentCosts.Query): Promise<departmentCosts.Output>;
export declare namespace departmentCosts {
    type Query = Resolved<IAccountingManagementReport.IDepartmentQuery>;
    type Output = Primitive<IResponse<IAccountingManagementReport.IDepartmentAnswer>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/management-reports/department-costs";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: departmentCosts.Query) => string;
}
