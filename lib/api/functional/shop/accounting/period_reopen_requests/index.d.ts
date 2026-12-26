import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../libs/shared/src/types/common.type";
import type { IAccounting } from "../../../../../libs/shared/src/types/financial-service/accounting/accounting-common.type";
import type { IAccountingPeriod } from "../../../../../libs/shared/src/types/financial-service/accounting/accounting-period.type";
export declare function list(connection: IConnection, query: list.Query): Promise<list.Output>;
export declare namespace list {
    type Query = Resolved<IAccountingPeriod.IReopenQuery>;
    type Output = Primitive<IResponse<IAccountingPeriod.IReopenList>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/period-reopen-requests";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: list.Query) => string;
}
export declare function detail(connection: IConnection, id: string, query: detail.Query): Promise<detail.Output>;
export declare namespace detail {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Output = Primitive<IResponse<IAccountingPeriod.IReopenRequestDetail>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/period-reopen-requests/:id";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (id: string, query: detail.Query) => string;
}
