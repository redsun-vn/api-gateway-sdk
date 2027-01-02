import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../libs/shared/src/types/common.type";
import type { IAccountingHouseholdBook } from "../../../../../libs/shared/src/types/financial-service/accounting/accounting-household-book.type";
export * as source_documents from "./source_documents";
export declare function find(connection: IConnection, query: find.Query): Promise<find.Output>;
export declare namespace find {
    type Query = Resolved<IAccountingHouseholdBook.IQuery>;
    type Output = Primitive<IResponse<IAccountingHouseholdBook.IBook>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/household-books";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: find.Query) => string;
}
export declare function print(connection: IConnection, query: print.Query): Promise<print.Output>;
export declare namespace print {
    type Query = Resolved<IAccountingHouseholdBook.IQuery>;
    type Output = Primitive<IResponse<IAccountingHouseholdBook.IBook>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/household-books/print";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: print.Query) => string;
}
export declare function $export(connection: IConnection, query: $export.Query): Promise<void>;
export declare namespace $export {
    type Query = Resolved<IAccountingHouseholdBook.IQuery>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/household-books/export";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: $export.Query) => string;
}
