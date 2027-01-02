import type { IConnection, Primitive, Resolved } from "@nestia/fetcher";
import type { IResponse } from "../../../../../libs/shared/src/types/common.type";
import type { IAccounting } from "../../../../../libs/shared/src/types/financial-service/accounting/accounting-common.type";
import type { IAccountingLedgerExport } from "../../../../../libs/shared/src/types/financial-service/accounting/accounting-ledger-export.type";
export * as tax_declaration_data from "./tax_declaration_data";
export * as downloads from "./downloads";
export declare function download(connection: IConnection, id: string): Promise<download.Output>;
export declare namespace download {
    type Output = Primitive<IResponse<IAccountingLedgerExport.IFileLink>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/ledger-exports/:id/download";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (id: string) => string;
}
export declare function findAll(connection: IConnection, query: findAll.Query): Promise<findAll.Output>;
export declare namespace findAll {
    type Query = Resolved<IAccountingLedgerExport.IQuery>;
    type Output = Primitive<IResponse<IAccountingLedgerExport.IList>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/ledger-exports";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: findAll.Query) => string;
}
export declare function create(connection: IConnection, query: create.Query, data: create.Input): Promise<create.Output>;
export declare namespace create {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Input = Resolved<IAccountingLedgerExport.ICreate>;
    type Output = Primitive<IResponse<IAccountingLedgerExport.IRun>>;
    const METADATA: {
        readonly method: "POST";
        readonly path: "/shop/accounting/ledger-exports";
        readonly request: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 201;
    };
    const path: (query: create.Query) => string;
}
export declare function retry(connection: IConnection, id: string): Promise<retry.Output>;
export declare namespace retry {
    type Output = Primitive<IResponse<IAccountingLedgerExport.IRun>>;
    const METADATA: {
        readonly method: "POST";
        readonly path: "/shop/accounting/ledger-exports/:id/retry";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 201;
    };
    const path: (id: string) => string;
}
