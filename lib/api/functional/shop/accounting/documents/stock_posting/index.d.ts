import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../libs/shared/src/types/common.type";
import type { IAccountingStockPosting } from "../../../../../../libs/shared/src/types/financial-service/accounting/accounting-stock-posting.type";
export declare function findStockPosting(connection: IConnection, query: findStockPosting.Query): Promise<findStockPosting.Output>;
export declare namespace findStockPosting {
    type Query = Resolved<IAccountingStockPosting.IQuery>;
    type Output = Primitive<IResponse<IAccountingStockPosting.IState>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/documents/stock-posting";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: findStockPosting.Query) => string;
}
