import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../libs/shared/src/types/common.type";
import type { IAccounting } from "../../../../../../libs/shared/src/types/financial-service/accounting/accounting-common.type";
import type { IAccountingPurchaseInvoice } from "../../../../../../libs/shared/src/types/financial-service/accounting/accounting-purchase-invoice.type";
export declare function confirmAdjustment(connection: IConnection, id: string, query: confirmAdjustment.Query, data: confirmAdjustment.Input): Promise<confirmAdjustment.Output>;
export declare namespace confirmAdjustment {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Input = Resolved<IAccountingPurchaseInvoice.IConfirmAdjustment>;
    type Output = Primitive<IResponse<IAccounting.ICreated>>;
    const METADATA: {
        readonly method: "PUT";
        readonly path: "/shop/accounting/purchase-invoices/:id/confirm-adjustment";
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
    const path: (id: string, query: confirmAdjustment.Query) => string;
}
