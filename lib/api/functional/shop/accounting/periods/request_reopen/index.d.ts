import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../libs/shared/src/types/common.type";
import type { IAccounting } from "../../../../../../libs/shared/src/types/financial-service/accounting/accounting-common.type";
import type { IAccountingPeriod } from "../../../../../../libs/shared/src/types/financial-service/accounting/accounting-period.type";
export declare function requestReopen(connection: IConnection, id: string, query: requestReopen.Query, data: requestReopen.Input): Promise<requestReopen.Output>;
export declare namespace requestReopen {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Input = Resolved<IAccountingPeriod.IReopenAsk>;
    type Output = Primitive<IResponse<IAccountingPeriod.IReopenRequested>>;
    const METADATA: {
        readonly method: "PUT";
        readonly path: "/shop/accounting/periods/:id/request-reopen";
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
    const path: (id: string, query: requestReopen.Query) => string;
}
