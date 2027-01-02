import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../libs/shared/src/types/common.type";
import type { IAccountingApprovalPolicy } from "../../../../../libs/shared/src/types/financial-service/accounting/accounting-approval-policy.type";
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
export declare function overview(connection: IConnection, query: overview.Query): Promise<overview.Output>;
export declare namespace overview {
    type Query = Resolved<IAccountingApprovalPolicy.IOverviewQuery>;
    type Output = Primitive<IResponse<IAccountingApprovalPolicy.IOverview>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/approval-policies/overview";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: overview.Query) => string;
}
export declare function timeline(connection: IConnection, query: timeline.Query): Promise<timeline.Output>;
export declare namespace timeline {
    type Query = Resolved<IAccountingApprovalPolicy.IHistoryQuery>;
    type Output = Primitive<IResponse<IAccountingApprovalPolicy.IHistory>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/approval-policies/timeline";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: timeline.Query) => string;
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
