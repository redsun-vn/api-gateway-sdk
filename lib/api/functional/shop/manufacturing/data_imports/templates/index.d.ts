import type { IConnection } from "@nestia/fetcher";
export declare function template(connection: IConnection, kind: string): Promise<void>;
export declare namespace template {
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/manufacturing/data-imports/templates/:kind";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (kind: string) => string;
}
