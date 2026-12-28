import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../libs/shared/src/types/common.type";
import type { IAccounting } from "../../../../../../libs/shared/src/types/financial-service/accounting/accounting-common.type";
import type { IAccountingPostingQueue } from "../../../../../../libs/shared/src/types/financial-service/accounting/accounting-posting-queue.type";
export declare function refundDeposit(connection: IConnection, id: string, query: refundDeposit.Query, data: refundDeposit.Input): Promise<refundDeposit.Output>;
export declare namespace refundDeposit {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Input = Resolved<IAccountingPostingQueue.IDepositRefund>;
    type Output = Primitive<IResponse<IAccountingPostingQueue.IDepositRefundDrafted>>;
    const METADATA: {
        readonly method: "POST";
        readonly path: "/shop/accounting/posting-queue/:id/deposit-refunds";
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
    const path: (id: string, query: refundDeposit.Query) => string;
}
