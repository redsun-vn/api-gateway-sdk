import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../../libs/shared/src/types/common.type";
import type { IAccountingApprovalPolicy } from "../../../../../../../libs/shared/src/types/financial-service/accounting/accounting-approval-policy.type";
import type { IAccounting } from "../../../../../../../libs/shared/src/types/financial-service/accounting/accounting-common.type";
export declare function requestChanges(connection: IConnection, query: requestChanges.Query, data: requestChanges.Input): Promise<requestChanges.Output>;
export declare namespace requestChanges {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Input = Resolved<IAccountingApprovalPolicy.IRequest>;
    type Output = Primitive<IResponse<IAccountingApprovalPolicy.IRequested>>;
    const METADATA: {
        readonly method: "POST";
        readonly path: "/shop/accounting/approval-policies/change-requests/batch";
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
    const path: (query: requestChanges.Query) => string;
}
