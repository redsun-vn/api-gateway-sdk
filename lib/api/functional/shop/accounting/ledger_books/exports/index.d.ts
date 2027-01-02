import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../libs/shared/src/types/common.type";
import type { IAccountingLedgerBook } from "../../../../../../libs/shared/src/types/financial-service/accounting/accounting-ledger-book.type";
export declare function start(connection: IConnection, bookCode: string, query: start.Query): Promise<start.Output>;
export declare namespace start {
    type Query = Resolved<IAccountingLedgerBook.IQuery>;
    type Output = Primitive<IResponse<IAccountingLedgerBook.IExport>>;
    const METADATA: {
        readonly method: "POST";
        readonly path: "/shop/accounting/ledger-books/:bookCode/exports";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 201;
    };
    const path: (bookCode: string, query: start.Query) => string;
}
