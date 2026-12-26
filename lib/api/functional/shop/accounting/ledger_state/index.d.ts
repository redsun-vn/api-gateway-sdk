import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../libs/shared/src/types/common.type";
import type { IAccounting } from "../../../../../libs/shared/src/types/financial-service/accounting/accounting-common.type";
import type { IAccountingSetup } from "../../../../../libs/shared/src/types/financial-service/accounting/accounting-setup.type";
export * as enable_trial from "./enable_trial";
export * as official_requests from "./official_requests";
export declare function find(connection: IConnection, query: find.Query): Promise<find.Output>;
export declare namespace find {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Output = Primitive<IResponse<IAccountingSetup.IState>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/ledger-state";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: find.Query) => string;
}
