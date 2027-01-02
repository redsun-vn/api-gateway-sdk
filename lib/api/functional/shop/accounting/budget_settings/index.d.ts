import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../libs/shared/src/types/common.type";
import type { IAccountingBudget } from "../../../../../libs/shared/src/types/financial-service/accounting/accounting-budget.type";
import type { IAccounting } from "../../../../../libs/shared/src/types/financial-service/accounting/accounting-common.type";
export declare function show(connection: IConnection, query: show.Query): Promise<show.Output>;
export declare namespace show {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Output = Primitive<IResponse<IAccountingBudget.ISettingAnswer>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/budget-settings";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: show.Query) => string;
}
export declare function save(connection: IConnection, query: save.Query, data: save.Input): Promise<save.Output>;
export declare namespace save {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Input = Resolved<IAccountingBudget.ISettingSave>;
    type Output = Primitive<IResponse<IAccountingBudget.ISettingAnswer>>;
    const METADATA: {
        readonly method: "PUT";
        readonly path: "/shop/accounting/budget-settings";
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
