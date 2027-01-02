import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../libs/shared/src/types/common.type";
import type { IAccounting } from "../../../../../libs/shared/src/types/financial-service/accounting/accounting-common.type";
import type { IAccountingCreditLimit } from "../../../../../libs/shared/src/types/financial-service/accounting/accounting-credit-limit.type";
export declare function settings(connection: IConnection, query: settings.Query): Promise<settings.Output>;
export declare namespace settings {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Output = Primitive<IResponse<IAccountingCreditLimit.ISetting>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/credit-limit-settings";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: settings.Query) => string;
}
export declare function saveSettings(connection: IConnection, query: saveSettings.Query, data: saveSettings.Input): Promise<saveSettings.Output>;
export declare namespace saveSettings {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Input = Resolved<IAccountingCreditLimit.ISettingSave>;
    type Output = Primitive<IResponse<IAccounting.IDone>>;
    const METADATA: {
        readonly method: "PUT";
        readonly path: "/shop/accounting/credit-limit-settings";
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
    const path: (query: saveSettings.Query) => string;
}
