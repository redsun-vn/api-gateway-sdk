import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../libs/shared/src/types/common.type";
import type { IWarehouseDocument } from "../../../../../libs/shared/src/types/inventory-service/iwarehouse-document.type";
export * as internal_use from "./internal_use";
export declare function list(connection: IConnection, query: list.Query): Promise<list.Output>;
export declare namespace list {
    type Query = Resolved<IWarehouseDocument.IStockQuery>;
    type Output = Primitive<IResponse<Array<IWarehouseDocument.IItemStock>>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/inventory/document-stocks";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: list.Query) => string;
}
