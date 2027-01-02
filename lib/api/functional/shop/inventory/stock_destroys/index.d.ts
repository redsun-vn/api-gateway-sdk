import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../libs/shared/src/types/common.type";
import type { IStockDestroy } from "../../../../../libs/shared/src/types/inventory-service/istock-destroy.type";
import type { IWarehouseDocument } from "../../../../../libs/shared/src/types/inventory-service/iwarehouse-document.type";
export * as attachments from "./attachments";
export * as prepaid_cards from "./prepaid_cards";
export * as $return from "./$return";
export declare function list(connection: IConnection, query: list.Query): Promise<list.Output>;
export declare namespace list {
    type Query = Resolved<IStockDestroy.IQuery>;
    type Output = Primitive<IResponse<IStockDestroy.IList>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/inventory/stock-destroys";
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
    type Output = Primitive<IResponse<IStockDestroy.IDetail>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/inventory/stock-destroys/:id/print";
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
    type Output = Primitive<IResponse<IStockDestroy.IDetail>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/inventory/stock-destroys/:id";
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
    type Input = Resolved<IStockDestroy.ISave>;
    type Output = Primitive<IResponse<IStockDestroy.IDetail>>;
    const METADATA: {
        readonly method: "POST";
        readonly path: "/shop/inventory/stock-destroys";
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
    type Input = Resolved<IStockDestroy.ISave>;
    type Output = Primitive<IResponse<IStockDestroy.IDetail>>;
    const METADATA: {
        readonly method: "PUT";
        readonly path: "/shop/inventory/stock-destroys/:id";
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
        readonly path: "/shop/inventory/stock-destroys/:id";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (id: string) => string;
}
export declare function submit(connection: IConnection, id: string, data: submit.Input): Promise<submit.Output>;
export declare namespace submit {
    type Input = Resolved<IWarehouseDocument.ISubmit>;
    type Output = Primitive<IResponse<IStockDestroy.IDetail>>;
    const METADATA: {
        readonly method: "PUT";
        readonly path: "/shop/inventory/stock-destroys/:id/submit";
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
export declare function withdraw(connection: IConnection, id: string, data: withdraw.Input): Promise<withdraw.Output>;
export declare namespace withdraw {
    type Input = Resolved<IWarehouseDocument.IVersion>;
    type Output = Primitive<IResponse<IStockDestroy.IDetail>>;
    const METADATA: {
        readonly method: "PUT";
        readonly path: "/shop/inventory/stock-destroys/:id/withdraw";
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
export declare function approve(connection: IConnection, id: string, data: approve.Input): Promise<approve.Output>;
export declare namespace approve {
    type Input = Resolved<IWarehouseDocument.IReason>;
    type Output = Primitive<IResponse<IStockDestroy.IDetail>>;
    const METADATA: {
        readonly method: "PUT";
        readonly path: "/shop/inventory/stock-destroys/:id/approve";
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
export declare function reject(connection: IConnection, id: string, data: reject.Input): Promise<reject.Output>;
export declare namespace reject {
    type Input = Resolved<IWarehouseDocument.IReason>;
    type Output = Primitive<IResponse<IStockDestroy.IDetail>>;
    const METADATA: {
        readonly method: "PUT";
        readonly path: "/shop/inventory/stock-destroys/:id/reject";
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
export declare function execute(connection: IConnection, id: string, data: execute.Input): Promise<execute.Output>;
export declare namespace execute {
    type Input = Resolved<IWarehouseDocument.ILateReason>;
    type Output = Primitive<IResponse<IStockDestroy.IDetail>>;
    const METADATA: {
        readonly method: "PUT";
        readonly path: "/shop/inventory/stock-destroys/:id/execute";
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
    type Output = Primitive<IResponse<IStockDestroy.IDetail>>;
    const METADATA: {
        readonly method: "PUT";
        readonly path: "/shop/inventory/stock-destroys/:id/cancel";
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
