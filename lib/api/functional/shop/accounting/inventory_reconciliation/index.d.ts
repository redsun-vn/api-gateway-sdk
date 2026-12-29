import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../libs/shared/src/types/common.type";
import type { IAccountingInventoryReconciliation } from "../../../../../libs/shared/src/types/financial-service/accounting/accounting-inventory-reconciliation.type";
export * as uninvoiced_receipts from "./uninvoiced_receipts";
export * as goods_in_transit from "./goods_in_transit";
export declare function find(connection: IConnection, query: find.Query): Promise<find.Output>;
export declare namespace find {
    type Query = Resolved<IAccountingInventoryReconciliation.IQuery>;
    type Output = Primitive<IResponse<IAccountingInventoryReconciliation.IView>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/inventory-reconciliation";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: find.Query) => string;
}
export declare function refresh(connection: IConnection, query: refresh.Query): Promise<refresh.Output>;
export declare namespace refresh {
    type Query = Resolved<IAccountingInventoryReconciliation.IQuery>;
    type Output = Primitive<IResponse<IAccountingInventoryReconciliation.IRefreshed>>;
    const METADATA: {
        readonly method: "PUT";
        readonly path: "/shop/accounting/inventory-reconciliation/refresh";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: refresh.Query) => string;
}
export declare function orders(connection: IConnection, query: orders.Query): Promise<orders.Output>;
export declare namespace orders {
    type Query = Resolved<IAccountingInventoryReconciliation.IListQuery>;
    type Output = Primitive<IResponse<IAccountingInventoryReconciliation.IOrders>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/inventory-reconciliation/orders";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: orders.Query) => string;
}
export declare function items(connection: IConnection, query: items.Query): Promise<items.Output>;
export declare namespace items {
    type Query = Resolved<IAccountingInventoryReconciliation.IItemQuery>;
    type Output = Primitive<IResponse<IAccountingInventoryReconciliation.IItems>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/inventory-reconciliation/items";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: items.Query) => string;
}
export declare function $export(connection: IConnection, query: $export.Query): Promise<void>;
export declare namespace $export {
    type Query = Resolved<IAccountingInventoryReconciliation.IExportQuery>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/inventory-reconciliation/export";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: $export.Query) => string;
}
export declare function print(connection: IConnection, query: print.Query): Promise<print.Output>;
export declare namespace print {
    type Query = Resolved<IAccountingInventoryReconciliation.IQuery>;
    type Output = Primitive<IResponse<IAccountingInventoryReconciliation.IPrint>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/inventory-reconciliation/print";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: print.Query) => string;
}
