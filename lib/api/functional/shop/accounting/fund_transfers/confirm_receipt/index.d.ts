import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../libs/shared/src/types/common.type";
import type { IAccounting } from "../../../../../../libs/shared/src/types/financial-service/accounting/accounting-common.type";
import type { IAccountingFundTransfer } from "../../../../../../libs/shared/src/types/financial-service/accounting/accounting-fund-transfer.type";
export declare function confirmReceipt(connection: IConnection, id: string, query: confirmReceipt.Query, data: confirmReceipt.Input): Promise<confirmReceipt.Output>;
export declare namespace confirmReceipt {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Input = Resolved<IAccountingFundTransfer.IConfirm>;
    type Output = Primitive<IResponse<IAccounting.IDone>>;
    const METADATA: {
        readonly method: "PUT";
        readonly path: "/shop/accounting/fund-transfers/:id/confirm-receipt";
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
    const path: (id: string, query: confirmReceipt.Query) => string;
}
