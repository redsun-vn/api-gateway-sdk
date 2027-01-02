import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../libs/shared/src/types/common.type";
import type { IAccountingOpeningBalance } from "../../../../../../libs/shared/src/types/financial-service/accounting/accounting-opening-balance.type";
export declare function template(connection: IConnection, query: template.Query): Promise<void>;
export declare namespace template {
    type Query = Resolved<IAccountingOpeningBalance.ITemplateQuery>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/opening-balances/import/template";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: template.Query) => string;
}
export declare function $import(connection: IConnection, query: $import.Query): Promise<$import.Output>;
export declare namespace $import {
    type Query = Resolved<IAccountingOpeningBalance.IImportQuery>;
    type Output = Primitive<IResponse<IAccountingOpeningBalance.IImportResult>>;
    const METADATA: {
        readonly method: "POST";
        readonly path: "/shop/accounting/opening-balances/import";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 201;
    };
    const path: (query: $import.Query) => string;
}
export declare function importInto(connection: IConnection, id: string, query: importInto.Query): Promise<importInto.Output>;
export declare namespace importInto {
    type Query = Resolved<IAccountingOpeningBalance.IImportQuery>;
    type Output = Primitive<IResponse<IAccountingOpeningBalance.IImportResult>>;
    const METADATA: {
        readonly method: "PUT";
        readonly path: "/shop/accounting/opening-balances/:id/import";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (id: string, query: importInto.Query) => string;
}
