import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../libs/shared/src/types/common.type";
import type { IAccounting } from "../../../../../libs/shared/src/types/financial-service/accounting/accounting-common.type";
import type { IAccountingSalesInvoice } from "../../../../../libs/shared/src/types/financial-service/accounting/accounting-sales-invoice.type";
export * as attachments from "./attachments";
export * as order_options from "./order_options";
export * as order_links from "./order_links";
export declare function list(connection: IConnection, query: list.Query): Promise<list.Output>;
export declare namespace list {
    type Query = Resolved<IAccountingSalesInvoice.IQuery>;
    type Output = Primitive<IResponse<IAccountingSalesInvoice.IList>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/sales-invoices";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: list.Query) => string;
}
export declare function $export(connection: IConnection, query: $export.Query): Promise<void>;
export declare namespace $export {
    type Query = Resolved<IAccountingSalesInvoice.IQuery>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/sales-invoices/export";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: $export.Query) => string;
}
export declare function print(connection: IConnection, id: string, query: print.Query): Promise<print.Output>;
export declare namespace print {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Output = Primitive<IResponse<IAccountingSalesInvoice.IPrint>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/sales-invoices/:id/print";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (id: string, query: print.Query) => string;
}
export declare function detail(connection: IConnection, id: string, query: detail.Query): Promise<detail.Output>;
export declare namespace detail {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Output = Primitive<IResponse<IAccountingSalesInvoice.IDetail>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/sales-invoices/:id";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (id: string, query: detail.Query) => string;
}
export declare function create(connection: IConnection, query: create.Query, data: create.Input): Promise<create.Output>;
export declare namespace create {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Input = Resolved<IAccountingSalesInvoice.ICreate>;
    type Output = Primitive<IResponse<IAccountingSalesInvoice.ISaved>>;
    const METADATA: {
        readonly method: "POST";
        readonly path: "/shop/accounting/sales-invoices";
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
    const path: (query: create.Query) => string;
}
export declare function update(connection: IConnection, id: string, query: update.Query, data: update.Input): Promise<update.Output>;
export declare namespace update {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Input = Resolved<IAccountingSalesInvoice.IUpdate>;
    type Output = Primitive<IResponse<IAccountingSalesInvoice.ISaved>>;
    const METADATA: {
        readonly method: "PUT";
        readonly path: "/shop/accounting/sales-invoices/:id";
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
    const path: (id: string, query: update.Query) => string;
}
export declare function cancel(connection: IConnection, id: string, query: cancel.Query, data: cancel.Input): Promise<cancel.Output>;
export declare namespace cancel {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Input = Resolved<IAccountingSalesInvoice.ICancel>;
    type Output = Primitive<IResponse<IAccountingSalesInvoice.ISaved>>;
    const METADATA: {
        readonly method: "PUT";
        readonly path: "/shop/accounting/sales-invoices/:id/cancel";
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
    const path: (id: string, query: cancel.Query) => string;
}
export declare function remove(connection: IConnection, id: string, query: remove.Query): Promise<remove.Output>;
export declare namespace remove {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Output = Primitive<IResponse<IAccounting.IDone>>;
    const METADATA: {
        readonly method: "DELETE";
        readonly path: "/shop/accounting/sales-invoices/:id";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (id: string, query: remove.Query) => string;
}
