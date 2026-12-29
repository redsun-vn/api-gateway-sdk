import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../libs/shared/src/types/common.type";
import type { IStocktake } from "../../../../../libs/shared/src/types/inventory-service/istocktake.type";
import type { IWarehouseDocument } from "../../../../../libs/shared/src/types/inventory-service/iwarehouse-document.type";
export * as generate_lines from "./generate_lines";
export * as lines from "./lines";
export * as count_by_barcode from "./count_by_barcode";
export declare function list(connection: IConnection, query: list.Query): Promise<list.Output>;
export declare namespace list {
    type Query = Resolved<IStocktake.IQuery>;
    type Output = Primitive<IResponse<IStocktake.IList>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/inventory/stocktakes";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: list.Query) => string;
}
export declare function print(connection: IConnection, id: string): Promise<print.Output>;
export declare namespace print {
    type Output = Primitive<IResponse<IStocktake.IDetail>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/inventory/stocktakes/:id/print";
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
    type Output = Primitive<IResponse<IStocktake.IDetail>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/inventory/stocktakes/:id";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (id: string) => string;
}
export declare function create(connection: IConnection, data: create.Input): Promise<create.Output>;
export declare namespace create {
    type Input = Resolved<IStocktake.ISave>;
    type Output = Primitive<IResponse<IStocktake.IDetail>>;
    const METADATA: {
        readonly method: "POST";
        readonly path: "/shop/inventory/stocktakes";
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
export declare function update(connection: IConnection, id: string, data: update.Input): Promise<update.Output>;
export declare namespace update {
    type Input = Resolved<IStocktake.ISave>;
    type Output = Primitive<IResponse<IStocktake.IDetail>>;
    const METADATA: {
        readonly method: "PUT";
        readonly path: "/shop/inventory/stocktakes/:id";
        readonly request: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (id: string) => string;
}
export declare function remove(connection: IConnection, id: string): Promise<remove.Output>;
export declare namespace remove {
    type Output = Primitive<IResponse<IWarehouseDocument.IDeleted>>;
    const METADATA: {
        readonly method: "DELETE";
        readonly path: "/shop/inventory/stocktakes/:id";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (id: string) => string;
}
export declare function start(connection: IConnection, id: string, data: start.Input): Promise<start.Output>;
export declare namespace start {
    type Input = Resolved<IWarehouseDocument.IVersion>;
    type Output = Primitive<IResponse<IStocktake.IDetail>>;
    const METADATA: {
        readonly method: "PUT";
        readonly path: "/shop/inventory/stocktakes/:id/start";
        readonly request: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (id: string) => string;
}
export declare function complete(connection: IConnection, id: string, data: complete.Input): Promise<complete.Output>;
export declare namespace complete {
    type Input = Resolved<IWarehouseDocument.ILateReason>;
    type Output = Primitive<IResponse<IStocktake.IDetail>>;
    const METADATA: {
        readonly method: "PUT";
        readonly path: "/shop/inventory/stocktakes/:id/complete";
        readonly request: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (id: string) => string;
}
