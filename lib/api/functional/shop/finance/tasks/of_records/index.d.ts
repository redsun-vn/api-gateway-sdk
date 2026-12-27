import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../libs/shared/src/types/common.type";
import type { IFinanceTask } from "../../../../../../libs/shared/src/types/financial-service/accounting/accounting-work-task.type";
export declare function ofRecords(connection: IConnection, query: ofRecords.Query): Promise<ofRecords.Output>;
export declare namespace ofRecords {
    type Query = Resolved<IFinanceTask.IRecordsQuery>;
    type Output = Primitive<IResponse<Array<IFinanceTask.IRow>>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/finance/tasks/of-records";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: ofRecords.Query) => string;
}
