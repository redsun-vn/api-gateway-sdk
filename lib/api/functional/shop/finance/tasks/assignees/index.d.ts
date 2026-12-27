import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../libs/shared/src/types/common.type";
import type { IFinanceTask } from "../../../../../../libs/shared/src/types/financial-service/accounting/accounting-work-task.type";
export declare function assigneesOfRecord(connection: IConnection, query: assigneesOfRecord.Query): Promise<assigneesOfRecord.Output>;
export declare namespace assigneesOfRecord {
    type Query = Resolved<IFinanceTask.IRecordQuery>;
    type Output = Primitive<IResponse<IFinanceTask.IAssignees>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/finance/tasks/assignees";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: assigneesOfRecord.Query) => string;
}
export declare function assignees(connection: IConnection, id: number): Promise<assignees.Output>;
export declare namespace assignees {
    type Output = Primitive<IResponse<IFinanceTask.IAssignees>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/finance/tasks/:id/assignees";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (id: number) => string;
}
