import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../libs/shared/src/types/common.type";
import type { IAccountingCashCount } from "../../../../../../libs/shared/src/types/financial-service/accounting/accounting-cash-count.type";
import type { IAccounting } from "../../../../../../libs/shared/src/types/financial-service/accounting/accounting-common.type";
export declare function counts(connection: IConnection, query: counts.Query): Promise<counts.Output>;
export declare namespace counts {
    type Query = Resolved<IAccountingCashCount.IQuery>;
    type Output = Primitive<IResponse<IAccountingCashCount.IList>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/cash-ledger/cash-counts";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: counts.Query) => string;
}
export declare function count(connection: IConnection, id: string, query: count.Query): Promise<count.Output>;
export declare namespace count {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Output = Primitive<IResponse<IAccountingCashCount.IDetail>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/cash-ledger/cash-counts/:id";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (id: string, query: count.Query) => string;
}
export declare function createCount(connection: IConnection, query: createCount.Query, data: createCount.Input): Promise<createCount.Output>;
export declare namespace createCount {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Input = Resolved<IAccountingCashCount.ICreate>;
    type Output = Primitive<IResponse<IAccountingCashCount.IDetail>>;
    const METADATA: {
        readonly method: "POST";
        readonly path: "/shop/accounting/cash-ledger/cash-counts";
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
    const path: (query: createCount.Query) => string;
}
