import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../../libs/shared/src/types/common.type";
import type { IAccounting } from "../../../../../../../libs/shared/src/types/financial-service/accounting/accounting-common.type";
import type { IAccountingVoucherCorrection } from "../../../../../../../libs/shared/src/types/financial-service/accounting/accounting-voucher-correction.type";
export declare function approveReplacement(connection: IConnection, id: string, requestId: string, query: approveReplacement.Query, data: approveReplacement.Input): Promise<approveReplacement.Output>;
export declare namespace approveReplacement {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Input = Resolved<IAccountingVoucherCorrection.IApprove>;
    type Output = Primitive<IResponse<IAccountingVoucherCorrection.IApproved>>;
    const METADATA: {
        readonly method: "PUT";
        readonly path: "/shop/accounting/purchase-invoices/:id/replacement-requests/:requestId/approve";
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
    const path: (id: string, requestId: string, query: approveReplacement.Query) => string;
}
