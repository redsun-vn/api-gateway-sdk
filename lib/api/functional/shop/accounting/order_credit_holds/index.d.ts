import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../libs/shared/src/types/common.type";
import type { IAccountingCreditLimit } from "../../../../../libs/shared/src/types/financial-service/accounting/accounting-credit-limit.type";
export declare function ofOrders(connection: IConnection, query: ofOrders.Query): Promise<ofOrders.Output>;
export declare namespace ofOrders {
    type Query = Resolved<IAccountingCreditLimit.IOrdersQuery>;
    type Output = Primitive<IResponse<Array<IAccountingCreditLimit.IHoldRow>>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/order-credit-holds";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: ofOrders.Query) => string;
}
