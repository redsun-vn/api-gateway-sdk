import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../libs/shared/src/types/common.type";
import type { IAccounting } from "../../../../../libs/shared/src/types/financial-service/accounting/accounting-common.type";
import type { IAccountingLedgerBook } from "../../../../../libs/shared/src/types/financial-service/accounting/accounting-ledger-book.type";
export * as file from "./file";
export declare function findAll(connection: IConnection, query: findAll.Query): Promise<findAll.Output>;
export declare namespace findAll {
    type Query = Resolved<IAccounting.IPageQuery>;
    type Output = Primitive<IResponse<IAccountingLedgerBook.IExportList>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/ledger-book-exports";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: findAll.Query) => string;
}
