import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../libs/shared/src/types/common.type";
import type { IAccounting } from "../../../../../../libs/shared/src/types/financial-service/accounting/accounting-common.type";
import type { IAccountingPostingQueue } from "../../../../../../libs/shared/src/types/financial-service/accounting/accounting-posting-queue.type";
export declare function answerDeferredOpening(connection: IConnection, id: string, query: answerDeferredOpening.Query, data: answerDeferredOpening.Input): Promise<answerDeferredOpening.Output>;
export declare namespace answerDeferredOpening {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Input = Resolved<IAccountingPostingQueue.IDeferredOpeningAnswer>;
    type Output = Primitive<IResponse<IAccountingPostingQueue.IDeferredOpeningAnswered>>;
    const METADATA: {
        readonly method: "PUT";
        readonly path: "/shop/accounting/posting-queue/:id/deferred-opening";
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
    const path: (id: string, query: answerDeferredOpening.Query) => string;
}
