import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../libs/shared/src/types/common.type";
import type { IAccounting } from "../../../../../../libs/shared/src/types/financial-service/accounting/accounting-common.type";
import type { IAccountingPostingQueue } from "../../../../../../libs/shared/src/types/financial-service/accounting/accounting-posting-queue.type";
export declare function settleCancelledCard(connection: IConnection, id: string, query: settleCancelledCard.Query, data: settleCancelledCard.Input): Promise<settleCancelledCard.Output>;
export declare namespace settleCancelledCard {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Input = Resolved<IAccountingPostingQueue.ICancelledCardChoice>;
    type Output = Primitive<IResponse<IAccountingPostingQueue.ICancelledCardSettled>>;
    const METADATA: {
        readonly method: "PUT";
        readonly path: "/shop/accounting/posting-queue/:id/cancelled-card";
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
    const path: (id: string, query: settleCancelledCard.Query) => string;
}
