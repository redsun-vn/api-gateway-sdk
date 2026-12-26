import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../../libs/shared/src/types/common.type";
import type { IAccountingApproval } from "../../../../../../../libs/shared/src/types/financial-service/accounting/accounting-approval.type";
import type { IAccounting } from "../../../../../../../libs/shared/src/types/financial-service/accounting/accounting-common.type";
export declare function approveChange(connection: IConnection, id: string, query: approveChange.Query, data: approveChange.Input): Promise<approveChange.Output>;
export declare namespace approveChange {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Input = Resolved<IAccounting.INote>;
    type Output = Primitive<IResponse<IAccountingApproval.IPolicyChanged>>;
    const METADATA: {
        readonly method: "PUT";
        readonly path: "/shop/accounting/approval-policies/change-requests/:id/approve";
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
    const path: (id: string, query: approveChange.Query) => string;
}
