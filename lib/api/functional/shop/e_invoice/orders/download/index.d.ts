import type { IConnection, Primitive } from "@nestia/fetcher";
export declare function downloadForStaff(connection: IConnection, orderId: string): Promise<downloadForStaff.Output>;
export declare namespace downloadForStaff {
    type Output = Primitive<any>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/e-invoice/orders/:orderId/download";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (orderId: string) => string;
}
