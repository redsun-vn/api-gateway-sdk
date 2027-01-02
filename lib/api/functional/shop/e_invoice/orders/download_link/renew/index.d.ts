import type { IConnection, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../../libs/shared/src/types/common.type";
import type { IEInvoice } from "../../../../../../../libs/shared/src/types/order-service/ie-invoice.type";
export declare function renewDownloadLink(connection: IConnection, orderId: string): Promise<renewDownloadLink.Output>;
export declare namespace renewDownloadLink {
    type Output = Primitive<IResponse<IEInvoice.IInvoiceDownloadLink>>;
    const METADATA: {
        readonly method: "POST";
        readonly path: "/shop/e-invoice/orders/:orderId/download-link/renew";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 201;
    };
    const path: (orderId: string) => string;
}
