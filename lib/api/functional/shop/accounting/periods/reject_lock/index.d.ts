import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../libs/shared/src/types/common.type";
import type { IAccounting } from "../../../../../../libs/shared/src/types/financial-service/accounting/accounting-common.type";
import type { IAccountingPeriod } from "../../../../../../libs/shared/src/types/financial-service/accounting/accounting-period.type";
export declare function rejectLock(connection: IConnection, id: string, query: rejectLock.Query, data: rejectLock.Input): Promise<rejectLock.Output>;
export declare namespace rejectLock {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Input = Resolved<IAccounting.IReason>;
    type Output = Primitive<IResponse<IAccountingPeriod.IPeriod>>;
    const METADATA: {
        readonly method: "PUT";
        readonly path: "/shop/accounting/periods/:id/reject-lock";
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
    const path: (id: string, query: rejectLock.Query) => string;
}
