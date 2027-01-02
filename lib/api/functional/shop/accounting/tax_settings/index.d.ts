import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../libs/shared/src/types/common.type";
import type { IAccounting } from "../../../../../libs/shared/src/types/financial-service/accounting/accounting-common.type";
import type { IAccountingTaxSetting } from "../../../../../libs/shared/src/types/financial-service/accounting/accounting-tax-setting.type";
export declare function find(connection: IConnection, query: find.Query): Promise<find.Output>;
export declare namespace find {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Output = Primitive<IResponse<IAccountingTaxSetting.IDetail>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/tax-settings";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: find.Query) => string;
}
export declare function history(connection: IConnection, query: history.Query): Promise<history.Output>;
export declare namespace history {
    type Query = Resolved<IAccountingTaxSetting.IHistoryQuery>;
    type Output = Primitive<IResponse<IAccounting.IChangeList>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/tax-settings/history";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: history.Query) => string;
}
export declare function save(connection: IConnection, query: save.Query, data: save.Input): Promise<save.Output>;
export declare namespace save {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Input = Resolved<IAccountingTaxSetting.ISave>;
    type Output = Primitive<IResponse<IAccountingTaxSetting.ISaved>>;
    const METADATA: {
        readonly method: "PUT";
        readonly path: "/shop/accounting/tax-settings";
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
