import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../libs/shared/src/types/common.type";
import type { IAccounting } from "../../../../../libs/shared/src/types/financial-service/accounting/accounting-common.type";
import type { IAccountingCurrency } from "../../../../../libs/shared/src/types/financial-service/accounting/accounting-currency.type";
export * as rates from "./rates";
export declare function settings(connection: IConnection, query: settings.Query): Promise<settings.Output>;
export declare namespace settings {
    type Query = Resolved<IAccountingCurrency.IQuery>;
    type Output = Primitive<IResponse<IAccountingCurrency.ISettings>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/currencies";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: settings.Query) => string;
}
export declare function options(connection: IConnection, query: options.Query): Promise<options.Output>;
export declare namespace options {
    type Query = Resolved<IAccountingCurrency.IOptionQuery>;
    type Output = Primitive<IResponse<IAccountingCurrency.IOptions>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/currencies/options";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: options.Query) => string;
}
export declare function save(connection: IConnection, query: save.Query, data: save.Input): Promise<save.Output>;
export declare namespace save {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Input = Resolved<IAccountingCurrency.ISave>;
    type Output = Primitive<IResponse<IAccountingCurrency.ISaved>>;
    const METADATA: {
        readonly method: "PUT";
        readonly path: "/shop/accounting/currencies";
        readonly request: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: save.Query) => string;
}
