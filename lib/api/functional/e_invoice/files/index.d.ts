import type { IConnection, Primitive } from "@nestia/fetcher";
export declare function downloadByCode(connection: IConnection, downloadCode: string): Promise<downloadByCode.Output>;
export declare namespace downloadByCode {
    type Output = Primitive<any>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/e-invoice/files/:downloadCode";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (downloadCode: string) => string;
}
