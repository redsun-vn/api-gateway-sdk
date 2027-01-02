import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../libs/shared/src/types/common.type";
import type { IAccountingDeferredRevenue } from "../../../../../libs/shared/src/types/financial-service/accounting/accounting-deferred-revenue.type";
export * as contracts from "./contracts";
export * as runs from "./runs";
export declare function balance(connection: IConnection, query: balance.Query): Promise<balance.Output>;
export declare namespace balance {
    type Query = Resolved<IAccountingDeferredRevenue.IBalanceQuery>;
    type Output = Primitive<IResponse<IAccountingDeferredRevenue.IBalance>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/revenue-recognition/balance";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: balance.Query) => string;
}
