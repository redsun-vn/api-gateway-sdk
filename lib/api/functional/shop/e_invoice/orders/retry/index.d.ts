import type { IConnection, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../libs/shared/src/types/common.type";
import type { IEInvoice } from "../../../../../../libs/shared/src/types/order-service/ie-invoice.type";
export declare function retryOrderInvoice(connection: IConnection, orderId: string): Promise<retryOrderInvoice.Output>;
export declare namespace retryOrderInvoice {
    type Output = Primitive<IResponse<IEInvoice.IInvoiceSendingResult>>;
    const METADATA: {
        readonly method: "POST";
        readonly path: "/shop/e-invoice/orders/:orderId/retry";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 201;
    };
    const path: (orderId: string) => string;
}
