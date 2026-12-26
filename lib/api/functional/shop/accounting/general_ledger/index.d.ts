import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../libs/shared/src/types/common.type";
import type { IAccountingBook } from "../../../../../libs/shared/src/types/financial-service/accounting/accounting-book.type";
export declare function find(connection: IConnection, query: find.Query): Promise<find.Output>;
export declare namespace find {
    type Query = Resolved<IAccountingBook.ILedgerQuery>;
    type Output = Primitive<IResponse<IAccountingBook.ILedger>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/general-ledger";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: find.Query) => string;
}
export declare function $export(connection: IConnection, query: $export.Query): Promise<void>;
export declare namespace $export {
    type Query = Resolved<IAccountingBook.ILedgerQuery>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/general-ledger/export";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: $export.Query) => string;
}
