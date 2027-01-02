import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../../libs/shared/src/types/common.type";
import type { IAccounting } from "../../../../../../../libs/shared/src/types/financial-service/accounting/accounting-common.type";
import type { IAccountingDeferredRevenue } from "../../../../../../../libs/shared/src/types/financial-service/accounting/accounting-deferred-revenue.type";
export declare function reopenOpening(connection: IConnection, id: string, query: reopenOpening.Query, data: reopenOpening.Input): Promise<reopenOpening.Output>;
export declare namespace reopenOpening {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Input = Resolved<IAccountingDeferredRevenue.IReopen>;
    type Output = Primitive<IResponse<IAccountingDeferredRevenue.IReopened>>;
    const METADATA: {
        readonly method: "PUT";
        readonly path: "/shop/accounting/revenue-recognition/contracts/:id/reopen-opening";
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
    const path: (id: string, query: reopenOpening.Query) => string;
}
