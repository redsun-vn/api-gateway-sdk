import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../libs/shared/src/types/common.type";
import type { IAccountingBook } from "../../../../../libs/shared/src/types/financial-service/accounting/accounting-book.type";
import type { IAccountingLedgerBook } from "../../../../../libs/shared/src/types/financial-service/accounting/accounting-ledger-book.type";
export declare function find(connection: IConnection, query: find.Query): Promise<find.Output>;
export declare namespace find {
    type Query = Resolved<IAccountingBook.ITrialQuery>;
    type Output = Primitive<IResponse<IAccountingBook.ITrial>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/trial-balance";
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
    type Query = Resolved<IAccountingLedgerBook.ITrialQuery>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/trial-balance/export";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: $export.Query) => string;
}
export declare function print(connection: IConnection, query: print.Query): Promise<print.Output>;
export declare namespace print {
    type Query = Resolved<IAccountingLedgerBook.ITrialQuery>;
    type Output = Primitive<IResponse<IAccountingLedgerBook.ITrialPrint>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/trial-balance/print";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: print.Query) => string;
}
