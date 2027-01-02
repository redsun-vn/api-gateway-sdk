import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../libs/shared/src/types/common.type";
import type { IEInvoice } from "../../../../../../libs/shared/src/types/order-service/ie-invoice.type";
export declare function verifyOrderInvoice(connection: IConnection, orderId: string, body: verifyOrderInvoice.Input): Promise<verifyOrderInvoice.Output>;
export declare namespace verifyOrderInvoice {
    type Input = Resolved<IEInvoice.IInvoiceVerifyRequest>;
    type Output = Primitive<IResponse<IEInvoice.IInvoiceSendingResult>>;
    const METADATA: {
        readonly method: "POST";
        readonly path: "/shop/e-invoice/orders/:orderId/verify";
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
    const path: (orderId: string) => string;
}
