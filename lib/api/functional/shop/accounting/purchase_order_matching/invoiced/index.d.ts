import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../libs/shared/src/types/common.type";
import type { IAccountingPurchaseOrderMatching } from "../../../../../../libs/shared/src/types/financial-service/accounting/accounting-purchase-order-matching.type";
export declare function invoices(connection: IConnection, query: invoices.Query): Promise<invoices.Output>;
export declare namespace invoices {
    type Query = Resolved<IAccountingPurchaseOrderMatching.IListQuery>;
    type Output = Primitive<IResponse<IAccountingPurchaseOrderMatching.IInvoices>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/purchase-order-matching/invoiced";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: invoices.Query) => string;
}
