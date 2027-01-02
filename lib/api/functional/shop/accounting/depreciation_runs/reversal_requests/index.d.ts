import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../libs/shared/src/types/common.type";
import type { IAccounting } from "../../../../../../libs/shared/src/types/financial-service/accounting/accounting-common.type";
import type { IAccountingVoucherCorrection } from "../../../../../../libs/shared/src/types/financial-service/accounting/accounting-voucher-correction.type";
export * as withdraw from "./withdraw";
export * as approve from "./approve";
export * as reject from "./reject";
export declare function requestReversal(connection: IConnection, id: string, query: requestReversal.Query, data: requestReversal.Input): Promise<requestReversal.Output>;
export declare namespace requestReversal {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Input = Resolved<IAccounting.IReason>;
    type Output = Primitive<IResponse<IAccountingVoucherCorrection.IRequested>>;
    const METADATA: {
        readonly method: "POST";
        readonly path: "/shop/accounting/depreciation-runs/:id/reversal-requests";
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
