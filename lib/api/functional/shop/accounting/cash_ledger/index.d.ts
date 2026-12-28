import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../libs/shared/src/types/common.type";
import type { IAccountingMoneyBook } from "../../../../../libs/shared/src/types/financial-service/accounting/accounting-money-book.type";
export * as cash_count from "./cash_count";
export * as cash_counts from "./cash_counts";
export declare function find(connection: IConnection, query: find.Query): Promise<find.Output>;
export declare namespace find {
    type Query = Resolved<IAccountingMoneyBook.IQuery>;
    type Output = Primitive<IResponse<IAccountingMoneyBook.IBook>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/cash-ledger";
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
    type Query = Resolved<IAccountingMoneyBook.IQuery>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/cash-ledger/export";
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
    type Query = Resolved<IAccountingMoneyBook.IQuery>;
    type Output = Primitive<IResponse<IAccountingMoneyBook.IPrint>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/cash-ledger/print";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: print.Query) => string;
}
export declare function differences(connection: IConnection, query: differences.Query): Promise<differences.Output>;
export declare namespace differences {
    type Query = Resolved<IAccountingMoneyBook.IQuery>;
    type Output = Primitive<IResponse<IAccountingMoneyBook.IDifferences>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/cash-ledger/differences";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: differences.Query) => string;
}
