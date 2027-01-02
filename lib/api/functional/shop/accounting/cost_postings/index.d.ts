import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../libs/shared/src/types/common.type";
import type { IAccountingCostPosting } from "../../../../../libs/shared/src/types/financial-service/accounting/accounting-cost-posting.type";
export * as issues from "./issues";
export * as exports from "./exports";
export * as statements from "./statements";
export declare function list(connection: IConnection, query: list.Query): Promise<list.Output>;
export declare namespace list {
    type Query = Resolved<IAccountingCostPosting.IQuery>;
    type Output = Primitive<IResponse<IAccountingCostPosting.IList>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/cost-postings";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: list.Query) => string;
}
