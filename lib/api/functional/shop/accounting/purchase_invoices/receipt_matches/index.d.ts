import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../libs/shared/src/types/common.type";
import type { IAccounting } from "../../../../../../libs/shared/src/types/financial-service/accounting/accounting-common.type";
import type { IAccountingPurchaseInvoice } from "../../../../../../libs/shared/src/types/financial-service/accounting/accounting-purchase-invoice.type";
export declare function matchReceipts(connection: IConnection, id: string, query: matchReceipts.Query, data: matchReceipts.Input): Promise<matchReceipts.Output>;
export declare namespace matchReceipts {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Input = Resolved<IAccountingPurchaseInvoice.IMatchReceipts>;
    type Output = Primitive<IResponse<IAccounting.ICreated>>;
    const METADATA: {
        readonly method: "PUT";
        readonly path: "/shop/accounting/purchase-invoices/:id/receipt-matches";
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
    const path: (id: string, query: matchReceipts.Query) => string;
}
