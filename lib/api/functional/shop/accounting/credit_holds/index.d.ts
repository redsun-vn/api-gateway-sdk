import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../libs/shared/src/types/common.type";
import type { IAccounting } from "../../../../../libs/shared/src/types/financial-service/accounting/accounting-common.type";
import type { IAccountingCreditLimit } from "../../../../../libs/shared/src/types/financial-service/accounting/accounting-credit-limit.type";
export declare function heldOrders(connection: IConnection, query: heldOrders.Query): Promise<heldOrders.Output>;
export declare namespace heldOrders {
    type Query = Resolved<IAccountingCreditLimit.IHoldQuery>;
    type Output = Primitive<IResponse<IAccountingCreditLimit.IHoldList>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/credit-holds";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: heldOrders.Query) => string;
}
export declare function release(connection: IConnection, orderId: string, query: release.Query, data: release.Input): Promise<release.Output>;
export declare namespace release {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Input = Resolved<IAccounting.IReason>;
    type Output = Primitive<IResponse<IAccountingCreditLimit.IReleased>>;
    const METADATA: {
        readonly method: "PUT";
        readonly path: "/shop/accounting/credit-holds/:orderId/release";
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
    const path: (orderId: string, query: release.Query) => string;
}
