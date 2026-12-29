import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../libs/shared/src/types/common.type";
import type { IAccounting } from "../../../../../../libs/shared/src/types/financial-service/accounting/accounting-common.type";
import type { IAccountingPurchaseInvoice } from "../../../../../../libs/shared/src/types/financial-service/accounting/accounting-purchase-invoice.type";
export declare function support(connection: IConnection, query: support.Query): Promise<support.Output>;
export declare namespace support {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Output = Primitive<IResponse<IAccountingPurchaseInvoice.IImportSupport>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/purchase-invoices/import/support";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: support.Query) => string;
}
export declare function $import(connection: IConnection, query: $import.Query): Promise<$import.Output>;
export declare namespace $import {
    type Query = Resolved<IAccountingPurchaseInvoice.IImportQuery>;
    type Output = Primitive<IResponse<IAccountingPurchaseInvoice.IImported>>;
    const METADATA: {
        readonly method: "POST";
        readonly path: "/shop/accounting/purchase-invoices/import";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 201;
    };
    const path: (query: $import.Query) => string;
}
