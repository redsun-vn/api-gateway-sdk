import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../libs/shared/src/types/common.type";
import type { IAccountingApproval } from "../../../../../../libs/shared/src/types/financial-service/accounting/accounting-approval.type";
export declare function department(connection: IConnection, query: department.Query): Promise<department.Output>;
export declare namespace department {
    type Query = Resolved<IAccountingApproval.IQuery>;
    type Output = Primitive<IResponse<IAccountingApproval.IList>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/approval-requests/all";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: department.Query) => string;
}
