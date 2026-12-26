import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../libs/shared/src/types/common.type";
import type { IAccountingApproval } from "../../../../../libs/shared/src/types/financial-service/accounting/accounting-approval.type";
import type { IAccounting } from "../../../../../libs/shared/src/types/financial-service/accounting/accounting-common.type";
export * as without_approver from "./without_approver";
export * as all from "./all";
export declare function list(connection: IConnection, query: list.Query): Promise<list.Output>;
export declare namespace list {
    type Query = Resolved<IAccountingApproval.IQuery>;
    type Output = Primitive<IResponse<IAccountingApproval.IList>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/approval-requests";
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
    type Output = Primitive<IResponse<IAccountingApproval.IRequestDetail>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/approval-requests/:id";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (id: string, query: detail.Query) => string;
}
