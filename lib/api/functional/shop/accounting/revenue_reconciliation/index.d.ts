import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../libs/shared/src/types/common.type";
import type { IAccountingSalesRevenue } from "../../../../../libs/shared/src/types/financial-service/accounting/accounting-sales-revenue.type";
export * as service_invoicing from "./service_invoicing";
export declare function reconcile(connection: IConnection, query: reconcile.Query): Promise<reconcile.Output>;
export declare namespace reconcile {
    type Query = Resolved<IAccountingSalesRevenue.IQuery>;
    type Output = Primitive<IResponse<IAccountingSalesRevenue.IReconciliation>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/revenue-reconciliation";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: reconcile.Query) => string;
}
export declare function $export(connection: IConnection, query: $export.Query): Promise<void>;
export declare namespace $export {
    type Query = Resolved<IAccountingSalesRevenue.IQuery>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/revenue-reconciliation/export";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: $export.Query) => string;
}
