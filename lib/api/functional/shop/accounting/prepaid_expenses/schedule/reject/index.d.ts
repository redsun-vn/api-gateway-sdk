import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../../libs/shared/src/types/common.type";
import type { IAccounting } from "../../../../../../../libs/shared/src/types/financial-service/accounting/accounting-common.type";
import type { IAccountingPrepaidExpense } from "../../../../../../../libs/shared/src/types/financial-service/accounting/accounting-prepaid-expense.type";
export declare function rejectSchedule(connection: IConnection, id: string, query: rejectSchedule.Query, data: rejectSchedule.Input): Promise<rejectSchedule.Output>;
export declare namespace rejectSchedule {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Input = Resolved<IAccountingPrepaidExpense.IRejectChange>;
    type Output = Primitive<IResponse<IAccounting.IDone>>;
    const METADATA: {
        readonly method: "PUT";
        readonly path: "/shop/accounting/prepaid-expenses/:id/schedule/reject";
        readonly request: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (id: string, query: rejectSchedule.Query) => string;
}
