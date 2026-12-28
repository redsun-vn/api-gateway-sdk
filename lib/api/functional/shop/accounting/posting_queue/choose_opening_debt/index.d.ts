import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../libs/shared/src/types/common.type";
import type { IAccounting } from "../../../../../../libs/shared/src/types/financial-service/accounting/accounting-common.type";
import type { IAccountingPostingQueue } from "../../../../../../libs/shared/src/types/financial-service/accounting/accounting-posting-queue.type";
export declare function chooseOpeningDebt(connection: IConnection, id: string, query: chooseOpeningDebt.Query, data: chooseOpeningDebt.Input): Promise<chooseOpeningDebt.Output>;
export declare namespace chooseOpeningDebt {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Input = Resolved<IAccountingPostingQueue.IOpeningDebtChoice>;
    type Output = Primitive<IResponse<IAccountingPostingQueue.IChosen>>;
    const METADATA: {
        readonly method: "PUT";
        readonly path: "/shop/accounting/posting-queue/:id/choose-opening-debt";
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
    const path: (id: string, query: chooseOpeningDebt.Query) => string;
}
