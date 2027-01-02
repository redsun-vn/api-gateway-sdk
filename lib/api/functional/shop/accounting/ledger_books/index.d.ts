import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../libs/shared/src/types/common.type";
import type { IAccounting } from "../../../../../libs/shared/src/types/financial-service/accounting/accounting-common.type";
import type { IAccountingLedgerBook } from "../../../../../libs/shared/src/types/financial-service/accounting/accounting-ledger-book.type";
export * as exports from "./exports";
export declare function print(connection: IConnection, bookCode: string, query: print.Query): Promise<print.Output>;
export declare namespace print {
    type Query = Resolved<IAccountingLedgerBook.IQuery>;
    type Output = Primitive<IResponse<IAccountingLedgerBook.IPrint>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/ledger-books/:bookCode/print";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (bookCode: string, query: print.Query) => string;
}
export declare function $export(connection: IConnection, bookCode: string, query: $export.Query): Promise<void>;
export declare namespace $export {
    type Query = Resolved<IAccountingLedgerBook.IQuery>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/ledger-books/:bookCode/export";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (bookCode: string, query: $export.Query) => string;
}
export declare function catalog(connection: IConnection, query: catalog.Query): Promise<catalog.Output>;
export declare namespace catalog {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Output = Primitive<IResponse<IAccountingLedgerBook.ICatalog>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/ledger-books";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: catalog.Query) => string;
}
export declare function find(connection: IConnection, bookCode: string, query: find.Query): Promise<find.Output>;
export declare namespace find {
    type Query = Resolved<IAccountingLedgerBook.IQuery>;
    type Output = Primitive<IResponse<IAccountingLedgerBook.IBook>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/ledger-books/:bookCode";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (bookCode: string, query: find.Query) => string;
}
