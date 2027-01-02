import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../../libs/shared/src/types/common.type";
import type { IEInvoice } from "../../../../../../../libs/shared/src/types/order-service/ie-invoice.type";
export declare function replaceOrderInvoice(connection: IConnection, orderId: string, invoiceId: string, body: replaceOrderInvoice.Input): Promise<replaceOrderInvoice.Output>;
export declare namespace replaceOrderInvoice {
    type Input = Resolved<IEInvoice.IInvoiceReplaceRequest>;
    type Output = Primitive<IResponse<IEInvoice.IInvoiceSendingResult>>;
    const METADATA: {
        readonly method: "POST";
        readonly path: "/shop/e-invoice/orders/:orderId/invoices/:invoiceId/replace";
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
    const path: (orderId: string, invoiceId: string) => string;
}
