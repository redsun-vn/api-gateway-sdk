import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../libs/shared/src/types/common.type";
import type { IEInvoice } from "../../../../../libs/shared/src/types/order-service/ie-invoice.type";
export declare function publishInvoiceWithSignature(connection: IConnection, orderId: string, data: publishInvoiceWithSignature.Input): Promise<publishInvoiceWithSignature.Output>;
export declare namespace publishInvoiceWithSignature {
    type Input = Resolved<IEInvoice.IInvoicePublishRequest>;
    type Output = Primitive<IResponse<IEInvoice.IInvoiceSendingResult>>;
    const METADATA: {
        readonly method: "POST";
        readonly path: "/shop/e-invoice/publish-with-signature/:orderId";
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
