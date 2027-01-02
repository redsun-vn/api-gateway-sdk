import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../libs/shared/src/types/common.type";
import type { IAccountingCashFlow } from "../../../../../../libs/shared/src/types/financial-service/accounting/accounting-cash-flow.type";
export declare function findEntries(connection: IConnection, query: findEntries.Query): Promise<findEntries.Output>;
export declare namespace findEntries {
    type Query = Resolved<IAccountingCashFlow.IEntryQuery>;
    type Output = Primitive<IResponse<IAccountingCashFlow.IEntryList>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/cash-flow/entries";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: findEntries.Query) => string;
}
export declare function saveEntries(connection: IConnection, query: saveEntries.Query, data: saveEntries.Input): Promise<saveEntries.Output>;
export declare namespace saveEntries {
    type Query = Resolved<IAccountingCashFlow.IEntryQuery>;
    type Input = Resolved<IAccountingCashFlow.ISave>;
    type Output = Primitive<IResponse<IAccountingCashFlow.ISaved>>;
    const METADATA: {
        readonly method: "PUT";
        readonly path: "/shop/accounting/cash-flow/entries";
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
    const path: (query: saveEntries.Query) => string;
}
