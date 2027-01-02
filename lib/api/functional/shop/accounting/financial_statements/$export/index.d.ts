import type { IConnection, Resolved } from "@nestia/fetcher";
import type { IAccountingStatementSet } from "../../../../../../libs/shared/src/types/financial-service/accounting/accounting-statement-set.type";
export declare function exportPeriod(connection: IConnection, query: exportPeriod.Query): Promise<void>;
export declare namespace exportPeriod {
    type Query = Resolved<IAccountingStatementSet.IPrintQuery>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/financial-statements/export";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: exportPeriod.Query) => string;
}
export declare function exportSet(connection: IConnection, id: string, query: exportSet.Query): Promise<void>;
export declare namespace exportSet {
    type Query = Resolved<IAccountingStatementSet.IPrintQuery>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/financial-statements/:id/export";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (id: string, query: exportSet.Query) => string;
}
