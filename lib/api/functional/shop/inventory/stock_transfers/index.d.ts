import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../libs/shared/src/types/common.type";
import type { IStockTransfer } from "../../../../../libs/shared/src/types/inventory-service/istock-transfer.type";
import type { IWarehouseDocument } from "../../../../../libs/shared/src/types/inventory-service/iwarehouse-document.type";
export * as discrepancies from "./discrepancies";
export declare function confirm(connection: IConnection, id: string, data: confirm.Input): Promise<confirm.Output>;
export declare namespace confirm {
    type Input = Resolved<IWarehouseDocument.IVersion>;
    type Output = Primitive<IResponse<IStockTransfer.IDetail>>;
    const METADATA: {
        readonly method: "PUT";
        readonly path: "/shop/inventory/stock-transfers/:id/confirm";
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
export declare function send(connection: IConnection, id: string, data: send.Input): Promise<send.Output>;
export declare namespace send {
    type Input = Resolved<IStockTransfer.IMove>;
    type Output = Primitive<IResponse<IStockTransfer.IDetail>>;
    const METADATA: {
        readonly method: "PUT";
        readonly path: "/shop/inventory/stock-transfers/:id/send";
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
export declare function receive(connection: IConnection, id: string, data: receive.Input): Promise<receive.Output>;
export declare namespace receive {
    type Input = Resolved<IStockTransfer.IMove>;
    type Output = Primitive<IResponse<IStockTransfer.IDetail>>;
    const METADATA: {
        readonly method: "PUT";
        readonly path: "/shop/inventory/stock-transfers/:id/receive";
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
export declare function cancel(connection: IConnection, id: string, data: cancel.Input): Promise<cancel.Output>;
export declare namespace cancel {
    type Input = Resolved<IWarehouseDocument.IReason>;
    type Output = Primitive<IResponse<IStockTransfer.IDetail>>;
    const METADATA: {
        readonly method: "PUT";
        readonly path: "/shop/inventory/stock-transfers/:id/cancel";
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
export declare function list(connection: IConnection, query: list.Query): Promise<list.Output>;
export declare namespace list {
    type Query = Resolved<IStockTransfer.IQuery>;
    type Output = Primitive<IResponse<IStockTransfer.IList>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/inventory/stock-transfers";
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
    type Output = Primitive<IResponse<IStockTransfer.IDetail>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/inventory/stock-transfers/:id/print";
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
    type Output = Primitive<IResponse<IStockTransfer.IDetail>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/inventory/stock-transfers/:id";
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
    type Input = Resolved<IStockTransfer.ISave>;
    type Output = Primitive<IResponse<IStockTransfer.IDetail>>;
    const METADATA: {
        readonly method: "POST";
        readonly path: "/shop/inventory/stock-transfers";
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
    type Input = Resolved<IStockTransfer.ISave>;
    type Output = Primitive<IResponse<IStockTransfer.IDetail>>;
    const METADATA: {
        readonly method: "PUT";
        readonly path: "/shop/inventory/stock-transfers/:id";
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
        readonly path: "/shop/inventory/stock-transfers/:id";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (id: string) => string;
}
