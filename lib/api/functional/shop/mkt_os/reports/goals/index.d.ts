import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../libs/shared/src/types/common.type";
import type { IMktOsReportGoals } from "../../../../../../libs/shared/src/types/crm-service/imkt-os-report-goals";
export declare function report(connection: IConnection, query: report.Query): Promise<report.Output>;
export declare namespace report {
    type Query = Resolved<IMktOsReportGoals.IQuery>;
    type Output = Primitive<IResponse<IMktOsReportGoals.IReport>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/mkt-os/reports/goals";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: report.Query) => string;
}
