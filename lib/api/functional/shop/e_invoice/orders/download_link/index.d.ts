import type { IConnection, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../libs/shared/src/types/common.type";
import type { IEInvoice } from "../../../../../../libs/shared/src/types/order-service/ie-invoice.type";
export * as renew from "./renew";
export declare function getDownloadLink(connection: IConnection, orderId: string): Promise<getDownloadLink.Output>;
export declare namespace getDownloadLink {
    type Output = Primitive<IResponse<IEInvoice.IInvoiceDownloadLink>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/e-invoice/orders/:orderId/download-link";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (orderId: string) => string;
}
