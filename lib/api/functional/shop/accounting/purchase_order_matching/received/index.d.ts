import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../libs/shared/src/types/common.type";
import type { IAccountingPurchaseOrderMatching } from "../../../../../../libs/shared/src/types/financial-service/accounting/accounting-purchase-order-matching.type";
export declare function receipts(connection: IConnection, query: receipts.Query): Promise<receipts.Output>;
export declare namespace receipts {
    type Query = Resolved<IAccountingPurchaseOrderMatching.IListQuery>;
    type Output = Primitive<IResponse<IAccountingPurchaseOrderMatching.IReceipts>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/purchase-order-matching/received";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: receipts.Query) => string;
}
