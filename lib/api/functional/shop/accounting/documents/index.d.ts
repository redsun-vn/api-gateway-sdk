import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../libs/shared/src/types/common.type";
import type { IAccountingDocumentLookup } from "../../../../../libs/shared/src/types/financial-service/accounting/accounting-document-lookup.type";
export * as stock_postings from "./stock_postings";
export * as stock_posting from "./stock_posting";
export declare function lookup(connection: IConnection, query: lookup.Query): Promise<lookup.Output>;
export declare namespace lookup {
    type Query = Resolved<IAccountingDocumentLookup.IQuery>;
    type Output = Primitive<IResponse<IAccountingDocumentLookup.ILookup>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/documents/lookup";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: lookup.Query) => string;
}
