import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../libs/shared/src/types/common.type";
import type { IAccounting } from "../../../../../libs/shared/src/types/financial-service/accounting/accounting-common.type";
import type { IAccountingHouseholdBusiness } from "../../../../../libs/shared/src/types/financial-service/accounting/accounting-household-business.type";
export * as earlier_revenue from "./earlier_revenue";
export * as uncategorized_items from "./uncategorized_items";
export * as item_industries from "./item_industries";
export declare function find(connection: IConnection, query: find.Query): Promise<find.Output>;
export declare namespace find {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Output = Primitive<IResponse<IAccountingHouseholdBusiness.ISettings>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/household-business-settings";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: find.Query) => string;
}
export declare function save(connection: IConnection, query: save.Query, data: save.Input): Promise<save.Output>;
export declare namespace save {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Input = Resolved<IAccountingHouseholdBusiness.IChange>;
    type Output = Primitive<IResponse<IAccountingHouseholdBusiness.IChoice>>;
    const METADATA: {
        readonly method: "PUT";
        readonly path: "/shop/accounting/household-business-settings";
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
export declare function start(connection: IConnection, query: start.Query, data: start.Input): Promise<start.Output>;
export declare namespace start {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Input = Resolved<IAccountingHouseholdBusiness.IStart>;
    type Output = Primitive<IResponse<IAccounting.IDone>>;
    const METADATA: {
        readonly method: "POST";
        readonly path: "/shop/accounting/household-business-settings/start";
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
    const path: (query: start.Query) => string;
}
export declare function history(connection: IConnection, query: history.Query): Promise<history.Output>;
export declare namespace history {
    type Query = Resolved<IAccounting.IPageQuery>;
    type Output = Primitive<IResponse<IAccountingHouseholdBusiness.IHistory>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/household-business-settings/history";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: history.Query) => string;
}
