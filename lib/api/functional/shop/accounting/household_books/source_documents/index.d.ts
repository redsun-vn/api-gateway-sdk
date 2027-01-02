import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../libs/shared/src/types/common.type";
import type { IAccountingHouseholdBook } from "../../../../../../libs/shared/src/types/financial-service/accounting/accounting-household-book.type";
export declare function sources(connection: IConnection, query: sources.Query): Promise<sources.Output>;
export declare namespace sources {
    type Query = Resolved<IAccountingHouseholdBook.ISourceQuery>;
    type Output = Primitive<IResponse<IAccountingHouseholdBook.ISourceList>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/household-books/source-documents";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: sources.Query) => string;
}
