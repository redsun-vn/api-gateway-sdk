import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../libs/shared/src/types/common.type";
import type { IAccounting } from "../../../../../../libs/shared/src/types/financial-service/accounting/accounting-common.type";
import type { IAccountingPrepaidExpense } from "../../../../../../libs/shared/src/types/financial-service/accounting/accounting-prepaid-expense.type";
export * as approve from "./approve";
export * as reject from "./reject";
export declare function changeSchedule(connection: IConnection, id: string, query: changeSchedule.Query, data: changeSchedule.Input): Promise<changeSchedule.Output>;
export declare namespace changeSchedule {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Input = Resolved<IAccountingPrepaidExpense.IChangeSchedule>;
    type Output = Primitive<IResponse<IAccountingPrepaidExpense.IScheduleChangeSent>>;
    const METADATA: {
        readonly method: "PUT";
        readonly path: "/shop/accounting/prepaid-expenses/:id/schedule";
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
    const path: (id: string, query: changeSchedule.Query) => string;
}
