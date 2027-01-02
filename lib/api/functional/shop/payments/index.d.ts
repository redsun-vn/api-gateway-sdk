import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse, IQuery, IResponsePagination } from "../../../../libs/shared/src/types/common.type";
import type { IPaymentOpen } from "../../../../libs/shared/src/types/payment-service/ipayment-open.type";
import type { IPayment } from "../../../../libs/shared/src/types/payment-service/ipayment.type";
export * as code from "./code";
export * as waiting_money from "./waiting_money";
export declare function open(connection: IConnection, data: open.Input): Promise<open.Output>;
export declare namespace open {
    type Input = Resolved<IPaymentOpen.IRequest>;
    type Output = Primitive<IResponse<IPaymentOpen.IOpened>>;
    const METADATA: {
        readonly method: "POST";
        readonly path: "/shop/payments/open";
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
    const path: () => string;
}
export declare function findAll(connection: IConnection, query: findAll.Query): Promise<findAll.Output>;
export declare namespace findAll {
    type Query = Resolved<IQuery>;
    type Output = Primitive<IResponse<IResponsePagination<IPayment.IPaymentResponse>>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/payments";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: findAll.Query) => string;
}
export declare function findOne(connection: IConnection, id: string): Promise<findOne.Output>;
export declare namespace findOne {
    type Output = Primitive<IResponse<IPayment.IPaymentResponse>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/payments/:id";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (id: string) => string;
}
export declare function $delete(connection: IConnection, id: string): Promise<$delete.Output>;
export declare namespace $delete {
    type Output = Primitive<IResponse<false | true>>;
    const METADATA: {
        readonly method: "DELETE";
        readonly path: "/shop/payments/:id";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (id: string) => string;
}
export declare function create(connection: IConnection, data: create.Input): Promise<create.Output>;
export declare namespace create {
    type Input = Resolved<IPayment.ICreatePayment>;
    type Output = Primitive<IResponse<IPayment.IPaymentResponse>>;
    const METADATA: {
        readonly method: "POST";
        readonly path: "/shop/payments";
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
    const path: () => string;
}
export declare function update(connection: IConnection, data: update.Input, id: string): Promise<update.Output>;
export declare namespace update {
    type Input = Resolved<IPayment.IUpdatePayment>;
    type Output = Primitive<IResponse<IPayment.IPaymentResponse>>;
    const METADATA: {
        readonly method: "PUT";
        readonly path: "/shop/payments/:id";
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
    const path: (id: string) => string;
}
