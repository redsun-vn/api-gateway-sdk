import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../libs/shared/src/types/common.type";
import type { IAccounting } from "../../../../../../libs/shared/src/types/financial-service/accounting/accounting-common.type";
import type { IAccountingPostingQueue } from "../../../../../../libs/shared/src/types/financial-service/accounting/accounting-posting-queue.type";
export declare function acceptReceipt(connection: IConnection, id: string, query: acceptReceipt.Query, data: acceptReceipt.Input): Promise<acceptReceipt.Output>;
export declare namespace acceptReceipt {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Input = Resolved<IAccountingPostingQueue.ISourceDecision>;
    type Output = Primitive<IResponse<IAccountingPostingQueue.ISourceVerified>>;
    const METADATA: {
        readonly method: "PUT";
        readonly path: "/shop/accounting/posting-queue/:id/accept-receipt";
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
    const path: (id: string, query: acceptReceipt.Query) => string;
}
