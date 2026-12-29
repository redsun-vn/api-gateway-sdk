import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../libs/shared/src/types/common.type";
import type { IGoodsReceipt } from "../../../../../libs/shared/src/types/inventory-service/igoods-receipt.type";
import type { IWarehouseDocument } from "../../../../../libs/shared/src/types/inventory-service/iwarehouse-document.type";
export * as post from "./post";
export declare function list(connection: IConnection, query: list.Query): Promise<list.Output>;
export declare namespace list {
    type Query = Resolved<IGoodsReceipt.IQuery>;
    type Output = Primitive<IResponse<IGoodsReceipt.IList>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/inventory/goods-receipts";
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
    type Output = Primitive<IResponse<IGoodsReceipt.IDetail>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/inventory/goods-receipts/:id/print";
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
    type Output = Primitive<IResponse<IGoodsReceipt.IDetail>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/inventory/goods-receipts/:id";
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
    type Input = Resolved<IGoodsReceipt.ICreate>;
    type Output = Primitive<IResponse<IGoodsReceipt.IDetail>>;
    const METADATA: {
        readonly method: "POST";
        readonly path: "/shop/inventory/goods-receipts";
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
export declare function update(connection: IConnection, id: string, { prices_only, ...data }: update.Input): Promise<update.Output>;
export declare namespace update {
    type Input = Resolved<IGoodsReceipt.IUpdate>;
    type Output = Primitive<IResponse<IGoodsReceipt.IDetail>>;
    const METADATA: {
        readonly method: "PUT";
        readonly path: "/shop/inventory/goods-receipts/:id";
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
        readonly path: "/shop/inventory/goods-receipts/:id";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (id: string) => string;
}
export declare function confirm(connection: IConnection, id: string, data: confirm.Input): Promise<confirm.Output>;
export declare namespace confirm {
    type Input = Resolved<IWarehouseDocument.IVersion>;
    type Output = Primitive<IResponse<IGoodsReceipt.IDetail>>;
    const METADATA: {
        readonly method: "PUT";
        readonly path: "/shop/inventory/goods-receipts/:id/confirm";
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
    type Output = Primitive<IResponse<IGoodsReceipt.IDetail>>;
    const METADATA: {
        readonly method: "PUT";
        readonly path: "/shop/inventory/goods-receipts/:id/cancel";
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
export declare function charges(connection: IConnection, id: string, data: charges.Input): Promise<charges.Output>;
export declare namespace charges {
    type Input = Resolved<IGoodsReceipt.ISaveCharges>;
    type Output = Primitive<IResponse<IGoodsReceipt.IDetail>>;
    const METADATA: {
        readonly method: "PUT";
        readonly path: "/shop/inventory/goods-receipts/:id/charges";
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
