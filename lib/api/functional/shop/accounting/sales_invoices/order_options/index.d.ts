import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../libs/shared/src/types/common.type";
import type { IAccountingSalesInvoice } from "../../../../../../libs/shared/src/types/financial-service/accounting/accounting-sales-invoice.type";
export declare function orderOptions(connection: IConnection, query: orderOptions.Query): Promise<orderOptions.Output>;
export declare namespace orderOptions {
    type Query = Resolved<IAccountingSalesInvoice.IOrderOptionQuery>;
    type Output = Primitive<IResponse<IAccountingSalesInvoice.IOrderOptionList>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/sales-invoices/order-options";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: orderOptions.Query) => string;
}
