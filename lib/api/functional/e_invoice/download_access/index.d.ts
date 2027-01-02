import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../libs/shared/src/types/common.type";
import type { IEInvoice } from "../../../../libs/shared/src/types/order-service/ie-invoice.type";
export declare function requestDownloadAccess(connection: IConnection, input: requestDownloadAccess.Input): Promise<requestDownloadAccess.Output>;
export declare namespace requestDownloadAccess {
    type Input = Resolved<IEInvoice.IInvoiceAccessRequest>;
    type Output = Primitive<IResponse<IEInvoice.IInvoiceAccess>>;
    const METADATA: {
        readonly method: "POST";
        readonly path: "/e-invoice/download-access";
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
