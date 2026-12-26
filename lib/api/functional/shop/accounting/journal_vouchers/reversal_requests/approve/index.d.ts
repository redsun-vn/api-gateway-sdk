import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../../libs/shared/src/types/common.type";
import type { IAccounting } from "../../../../../../../libs/shared/src/types/financial-service/accounting/accounting-common.type";
import type { IAccountingVoucher } from "../../../../../../../libs/shared/src/types/financial-service/accounting/accounting-voucher.type";
export declare function approveReversal(connection: IConnection, id: string, requestId: string, query: approveReversal.Query, data: approveReversal.Input): Promise<approveReversal.Output>;
export declare namespace approveReversal {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Input = Resolved<IAccountingVoucher.ICorrectionApprove>;
    type Output = Primitive<IResponse<IAccountingVoucher.ICorrectionApproved>>;
    const METADATA: {
        readonly method: "PUT";
        readonly path: "/shop/accounting/journal-vouchers/:id/reversal-requests/:requestId/approve";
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
    const path: (id: string, requestId: string, query: approveReversal.Query) => string;
}
