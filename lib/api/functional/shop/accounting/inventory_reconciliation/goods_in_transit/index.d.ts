import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../libs/shared/src/types/common.type";
import type { IAccountingInventoryReconciliation } from "../../../../../../libs/shared/src/types/financial-service/accounting/accounting-inventory-reconciliation.type";
export declare function invoices(connection: IConnection, query: invoices.Query): Promise<invoices.Output>;
export declare namespace invoices {
    type Query = Resolved<IAccountingInventoryReconciliation.IListQuery>;
    type Output = Primitive<IResponse<IAccountingInventoryReconciliation.IInvoices>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/inventory-reconciliation/goods-in-transit";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: invoices.Query) => string;
}
