import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../libs/shared/src/types/common.type";
import type { IAccounting } from "../../../../../../libs/shared/src/types/financial-service/accounting/accounting-common.type";
import type { IAccountingCurrency } from "../../../../../../libs/shared/src/types/financial-service/accounting/accounting-currency.type";
export * as history from "./history";
export declare function template(connection: IConnection, query: template.Query): Promise<void>;
export declare namespace template {
    type Query = Resolved<IAccounting.IScopeQuery>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/currencies/rates/template";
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
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Output = Primitive<IResponse<IAccountingCurrency.IImported>>;
    const METADATA: {
        readonly method: "POST";
        readonly path: "/shop/accounting/currencies/rates/import";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 201;
    };
    const path: (query: $import.Query) => string;
}
