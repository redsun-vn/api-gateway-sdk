import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../libs/shared/src/types/common.type";
import type { IAccountingStockPosting } from "../../../../../../libs/shared/src/types/financial-service/accounting/accounting-stock-posting.type";
export declare function findStockPostings(connection: IConnection, query: findStockPostings.Query): Promise<findStockPostings.Output>;
export declare namespace findStockPostings {
    type Query = Resolved<IAccountingStockPosting.IManyQuery>;
    type Output = Primitive<IResponse<IAccountingStockPosting.IStates>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/documents/stock-postings";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: findStockPostings.Query) => string;
}
