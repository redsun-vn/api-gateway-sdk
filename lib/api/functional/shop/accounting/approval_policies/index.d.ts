import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../libs/shared/src/types/common.type";
import type { IAccountingApproval } from "../../../../../libs/shared/src/types/financial-service/accounting/accounting-approval.type";
import type { IAccounting } from "../../../../../libs/shared/src/types/financial-service/accounting/accounting-common.type";
export * as change_requests from "./change_requests";
export declare function list(connection: IConnection, query: list.Query): Promise<list.Output>;
export declare namespace list {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Output = Primitive<IResponse<IAccountingApproval.IPolicies>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/approval-policies";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: list.Query) => string;
}
export declare function history(connection: IConnection, query: history.Query): Promise<history.Output>;
export declare namespace history {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Output = Primitive<IResponse<Array<IAccountingApproval.IPolicy>>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/approval-policies/history";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: history.Query) => string;
}
