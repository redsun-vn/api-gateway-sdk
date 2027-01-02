import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../../libs/shared/src/types/common.type";
import type { IAccounting } from "../../../../../../../libs/shared/src/types/financial-service/accounting/accounting-common.type";
import type { IAccountingPrepaidExpense } from "../../../../../../../libs/shared/src/types/financial-service/accounting/accounting-prepaid-expense.type";
export declare function approveSchedule(connection: IConnection, id: string, query: approveSchedule.Query, data: approveSchedule.Input): Promise<approveSchedule.Output>;
export declare namespace approveSchedule {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Input = Resolved<IAccountingPrepaidExpense.IApproveChange>;
    type Output = Primitive<IResponse<IAccountingPrepaidExpense.IApproved>>;
    const METADATA: {
        readonly method: "PUT";
        readonly path: "/shop/accounting/prepaid-expenses/:id/schedule/approve";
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
    const path: (id: string, query: approveSchedule.Query) => string;
}
