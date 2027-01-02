import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../libs/shared/src/types/common.type";
import type { IAccounting } from "../../../../../../libs/shared/src/types/financial-service/accounting/accounting-common.type";
import type { IAccountingPeriodClose } from "../../../../../../libs/shared/src/types/financial-service/accounting/accounting-period-close.type";
export declare function saveSchedule(connection: IConnection, query: saveSchedule.Query, data: saveSchedule.Input): Promise<saveSchedule.Output>;
export declare namespace saveSchedule {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Input = Resolved<IAccountingPeriodClose.IScheduleSave>;
    type Output = Primitive<IResponse<IAccounting.IDone>>;
    const METADATA: {
        readonly method: "PUT";
        readonly path: "/shop/accounting/period-closings/schedule";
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
    const path: (query: saveSchedule.Query) => string;
}
