import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../libs/shared/src/types/common.type";
import type { IAccounting } from "../../../../../../libs/shared/src/types/financial-service/accounting/accounting-common.type";
import type { IAccountingPostingQueue } from "../../../../../../libs/shared/src/types/financial-service/accounting/accounting-posting-queue.type";
export declare function saveSourceScopes(connection: IConnection, query: saveSourceScopes.Query, data: saveSourceScopes.Input): Promise<saveSourceScopes.Output>;
export declare namespace saveSourceScopes {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Input = Resolved<IAccountingPostingQueue.ISourceScopeSave>;
    type Output = Primitive<IResponse<IAccounting.IDone>>;
    const METADATA: {
        readonly method: "PUT";
        readonly path: "/shop/accounting/posting-queue/source-scopes";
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
    const path: (query: saveSourceScopes.Query) => string;
}
