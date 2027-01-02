import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../libs/shared/src/types/common.type";
import type { IAccountingSetup } from "../../../../../../libs/shared/src/types/financial-service/accounting/accounting-setup.type";
export declare function unpostedDocuments(connection: IConnection, query: unpostedDocuments.Query): Promise<unpostedDocuments.Output>;
export declare namespace unpostedDocuments {
    type Query = Resolved<IAccountingSetup.IUnpostedQuery>;
    type Output = Primitive<IResponse<IAccountingSetup.IUnpostedList>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/ledger-state/unposted-documents";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: unpostedDocuments.Query) => string;
}
