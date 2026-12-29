import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../../libs/shared/src/types/common.type";
import type { IAccounting } from "../../../../../../../libs/shared/src/types/financial-service/accounting/accounting-common.type";
export declare function rejectReversal(connection: IConnection, id: string, requestId: string, query: rejectReversal.Query, data: rejectReversal.Input): Promise<rejectReversal.Output>;
export declare namespace rejectReversal {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Input = Resolved<IAccounting.IReason>;
    type Output = Primitive<IResponse<IAccounting.IDone>>;
    const METADATA: {
        readonly method: "PUT";
        readonly path: "/shop/accounting/purchase-invoices/:id/reversal-requests/:requestId/reject";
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
    const path: (id: string, requestId: string, query: rejectReversal.Query) => string;
}
