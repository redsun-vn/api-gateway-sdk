import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse, IResponsePagination } from "../../../../../libs/shared/src/types/common.type";
import type { IEInvoice } from "../../../../../libs/shared/src/types/order-service/ie-invoice.type";
export * as download from "./download";
export * as download_link from "./download_link";
export * as retry from "./retry";
export * as verify from "./verify";
export * as signed from "./signed";
export * as invoices from "./invoices";
export * as lookup from "./lookup";
export declare function findOrderInvoices(connection: IConnection, query: findOrderInvoices.Query): Promise<findOrderInvoices.Output>;
export declare namespace findOrderInvoices {
    type Query = Resolved<IEInvoice.IOrderInvoiceQuery>;
    type Output = Primitive<IResponse<IResponsePagination<IEInvoice.IOrderInvoice>>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/e-invoice/orders";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: findOrderInvoices.Query) => string;
}
export declare function findOrderInvoice(connection: IConnection, orderId: string): Promise<findOrderInvoice.Output>;
export declare namespace findOrderInvoice {
    type Output = Primitive<IResponse<null | IEInvoice.IOrderInvoice>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/e-invoice/orders/:orderId";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (orderId: string) => string;
}
