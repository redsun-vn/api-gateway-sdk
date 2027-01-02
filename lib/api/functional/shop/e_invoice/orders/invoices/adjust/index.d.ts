import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../../libs/shared/src/types/common.type";
import type { IEInvoice } from "../../../../../../../libs/shared/src/types/order-service/ie-invoice.type";
export declare function adjustOrderInvoice(connection: IConnection, orderId: string, invoiceId: string, body: adjustOrderInvoice.Input): Promise<adjustOrderInvoice.Output>;
export declare namespace adjustOrderInvoice {
    type Input = Resolved<IEInvoice.IInvoiceAdjustRequest>;
    type Output = Primitive<IResponse<IEInvoice.IInvoiceSendingResult>>;
    const METADATA: {
        readonly method: "POST";
        readonly path: "/shop/e-invoice/orders/:orderId/invoices/:invoiceId/adjust";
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
