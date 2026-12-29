import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../libs/shared/src/types/common.type";
import type { IAccounting } from "../../../../../../libs/shared/src/types/financial-service/accounting/accounting-common.type";
import type { IAccountingVoucherCorrection } from "../../../../../../libs/shared/src/types/financial-service/accounting/accounting-voucher-correction.type";
export * as withdraw from "./withdraw";
export * as approve from "./approve";
export * as reject from "./reject";
export declare function requestReplacement(connection: IConnection, id: string, query: requestReplacement.Query, data: requestReplacement.Input): Promise<requestReplacement.Output>;
export declare namespace requestReplacement {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Input = Resolved<IAccounting.IReason>;
    type Output = Primitive<IResponse<IAccountingVoucherCorrection.IRequested>>;
    const METADATA: {
        readonly method: "POST";
        readonly path: "/shop/accounting/purchase-invoices/:id/replacement-requests";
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
    const path: (id: string, query: requestReplacement.Query) => string;
}
