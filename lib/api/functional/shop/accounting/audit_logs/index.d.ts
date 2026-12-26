import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../libs/shared/src/types/common.type";
import type { IAccountingApproval } from "../../../../../libs/shared/src/types/financial-service/accounting/accounting-approval.type";
export declare function list(connection: IConnection, query: list.Query): Promise<list.Output>;
export declare namespace list {
    type Query = Resolved<IAccountingApproval.IAuditQuery>;
    type Output = Primitive<IResponse<IAccountingApproval.IAuditList>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/audit-logs";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: list.Query) => string;
}
