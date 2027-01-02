import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse, IResponsePagination } from "../../../../../libs/shared/src/types/common.type";
import type { IWaitingMoney } from "../../../../../libs/shared/src/types/payment-service/iwaiting-money.type";
export declare function findAll(connection: IConnection, query: findAll.Query): Promise<findAll.Output>;
export declare namespace findAll {
    type Query = Resolved<IWaitingMoney.IQuery>;
    type Output = Primitive<IResponse<IResponsePagination<IWaitingMoney.IItem>>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/payments/waiting-money";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: findAll.Query) => string;
}
export declare function resolve(connection: IConnection, transactionId: string, data: resolve.Input): Promise<resolve.Output>;
export declare namespace resolve {
    type Input = Resolved<IWaitingMoney.IResolve>;
    type Output = Primitive<IResponse<IWaitingMoney.IResolved>>;
    const METADATA: {
        readonly method: "POST";
        readonly path: "/shop/payments/waiting-money/:transactionId/resolve";
        readonly request: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 201;
    };
    const path: (transactionId: string) => string;
}
