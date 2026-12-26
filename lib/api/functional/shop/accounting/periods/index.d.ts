import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../libs/shared/src/types/common.type";
import type { IAccounting } from "../../../../../libs/shared/src/types/financial-service/accounting/accounting-common.type";
import type { IAccountingPeriod } from "../../../../../libs/shared/src/types/financial-service/accounting/accounting-period.type";
export * as request_lock from "./request_lock";
export * as cancel_lock from "./cancel_lock";
export * as approve_lock from "./approve_lock";
export * as reject_lock from "./reject_lock";
export * as request_reopen from "./request_reopen";
export * as withdraw_reopen from "./withdraw_reopen";
export * as approve_reopen from "./approve_reopen";
export * as reject_reopen from "./reject_reopen";
export * as reopen_entries from "./reopen_entries";
export declare function list(connection: IConnection, query: list.Query): Promise<list.Output>;
export declare namespace list {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Output = Primitive<IResponse<IAccountingPeriod.IList>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/periods";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: list.Query) => string;
}
export declare function detail(connection: IConnection, id: string, query: detail.Query): Promise<detail.Output>;
export declare namespace detail {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Output = Primitive<IResponse<IAccountingPeriod.IDetail>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/periods/:id";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (id: string, query: detail.Query) => string;
}
export declare function update(connection: IConnection, id: string, query: update.Query, data: update.Input): Promise<update.Output>;
export declare namespace update {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Input = Resolved<IAccountingPeriod.IUpdate>;
    type Output = Primitive<IResponse<IAccountingPeriod.IPeriod>>;
    const METADATA: {
        readonly method: "PUT";
        readonly path: "/shop/accounting/periods/:id";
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
    const path: (id: string, query: update.Query) => string;
}
