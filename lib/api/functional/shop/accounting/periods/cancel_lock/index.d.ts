import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../libs/shared/src/types/common.type";
import type { IAccounting } from "../../../../../../libs/shared/src/types/financial-service/accounting/accounting-common.type";
import type { IAccountingPeriod } from "../../../../../../libs/shared/src/types/financial-service/accounting/accounting-period.type";
export declare function cancelLock(connection: IConnection, id: string, query: cancelLock.Query, data: cancelLock.Input): Promise<cancelLock.Output>;
export declare namespace cancelLock {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Input = Resolved<IAccountingPeriod.IOptionalReason>;
    type Output = Primitive<IResponse<IAccountingPeriod.IPeriod>>;
    const METADATA: {
        readonly method: "PUT";
        readonly path: "/shop/accounting/periods/:id/cancel-lock";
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
    const path: (id: string, query: cancelLock.Query) => string;
}
