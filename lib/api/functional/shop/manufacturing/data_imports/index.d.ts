import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../libs/shared/src/types/common.type";
import type { IStockAdjustment } from "../../../../../libs/shared/src/types/inventory-service/istock-adjustment.type";
export * as templates from "./templates";
export declare function upload(connection: IConnection, { warehouse_id }: upload.Query): Promise<upload.Output>;
export declare namespace upload {
    type Query = Resolved<IStockAdjustment.IImportQuery>;
    type Output = Primitive<IResponse<IStockAdjustment.IImport>>;
    const METADATA: {
        readonly method: "POST";
        readonly path: "/shop/manufacturing/data-imports";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 201;
    };
    const path: ({ warehouse_id }: upload.Query) => string;
}
export declare function errors(connection: IConnection, id: string): Promise<void>;
export declare namespace errors {
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/manufacturing/data-imports/:id/errors";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (id: string) => string;
}
export declare function detail(connection: IConnection, id: string): Promise<detail.Output>;
export declare namespace detail {
    type Output = Primitive<IResponse<IStockAdjustment.IImport>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/manufacturing/data-imports/:id";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (id: string) => string;
}
export declare function cancel(connection: IConnection, id: string): Promise<cancel.Output>;
export declare namespace cancel {
    type Output = Primitive<IResponse<IStockAdjustment.IImport>>;
    const METADATA: {
        readonly method: "PUT";
        readonly path: "/shop/manufacturing/data-imports/:id/cancel";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (id: string) => string;
}
export declare function apply(connection: IConnection, id: string): Promise<apply.Output>;
export declare namespace apply {
    type Output = Primitive<IResponse<IStockAdjustment.IImport>>;
    const METADATA: {
        readonly method: "PUT";
        readonly path: "/shop/manufacturing/data-imports/:id/apply";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (id: string) => string;
}
