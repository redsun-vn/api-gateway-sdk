import type { IConnection, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../libs/shared/src/types/common.type";
import type { IMisaInvoice } from "../../../../../libs/shared/src/types/order-service/imisa-invoice.type";
export declare function testConnection(connection: IConnection, shopId: string): Promise<testConnection.Output>;
export declare namespace testConnection {
    type Output = Primitive<IResponse<IMisaInvoice.IConnectionResult>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/misa-invoice/:shopId/test-connection";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (shopId: string) => string;
}
