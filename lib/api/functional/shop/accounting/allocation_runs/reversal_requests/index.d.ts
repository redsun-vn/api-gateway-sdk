import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../libs/shared/src/types/common.type";
import type { IAccounting } from "../../../../../../libs/shared/src/types/financial-service/accounting/accounting-common.type";
import type { IAccountingCostAllocation } from "../../../../../../libs/shared/src/types/financial-service/accounting/accounting-cost-allocation.type";
export * as approve from "./approve";
export * as reject from "./reject";
export * as withdraw from "./withdraw";
export declare function requestReversal(connection: IConnection, id: string, query: requestReversal.Query, data: requestReversal.Input): Promise<requestReversal.Output>;
export declare namespace requestReversal {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Input = Resolved<IAccountingCostAllocation.IRefuse>;
    type Output = Primitive<IResponse<IAccountingCostAllocation.IReversalRequested>>;
    const METADATA: {
        readonly method: "POST";
        readonly path: "/shop/accounting/allocation-runs/:id/reversal-requests";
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
    const path: (id: string, query: requestReversal.Query) => string;
}
