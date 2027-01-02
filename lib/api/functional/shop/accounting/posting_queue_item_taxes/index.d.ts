import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../libs/shared/src/types/common.type";
import type { IAccounting } from "../../../../../libs/shared/src/types/financial-service/accounting/accounting-common.type";
import type { IAccountingPostingQueue } from "../../../../../libs/shared/src/types/financial-service/accounting/accounting-posting-queue.type";
export declare function findUntaxedItems(connection: IConnection, query: findUntaxedItems.Query): Promise<findUntaxedItems.Output>;
export declare namespace findUntaxedItems {
    type Query = Resolved<IAccountingPostingQueue.IUntaxedQuery>;
    type Output = Primitive<IResponse<IAccountingPostingQueue.IUntaxedItems>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/posting-queue-item-taxes";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: findUntaxedItems.Query) => string;
}
export declare function declareItemTax(connection: IConnection, query: declareItemTax.Query, data: declareItemTax.Input): Promise<declareItemTax.Output>;
export declare namespace declareItemTax {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Input = Resolved<IAccountingPostingQueue.IItemTaxDeclare>;
    type Output = Primitive<IResponse<IAccountingPostingQueue.IItemTaxDeclared>>;
    const METADATA: {
        readonly method: "PUT";
        readonly path: "/shop/accounting/posting-queue-item-taxes";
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
    const path: (query: declareItemTax.Query) => string;
}
