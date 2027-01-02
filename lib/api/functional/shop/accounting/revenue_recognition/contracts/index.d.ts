import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../libs/shared/src/types/common.type";
import type { IAccounting } from "../../../../../../libs/shared/src/types/financial-service/accounting/accounting-common.type";
import type { IAccountingDeferredRevenue } from "../../../../../../libs/shared/src/types/financial-service/accounting/accounting-deferred-revenue.type";
export * as reopen_opening from "./reopen_opening";
export declare function list(connection: IConnection, query: list.Query): Promise<list.Output>;
export declare namespace list {
    type Query = Resolved<IAccountingDeferredRevenue.IContractQuery>;
    type Output = Primitive<IResponse<IAccountingDeferredRevenue.IContractList>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/revenue-recognition/contracts";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: list.Query) => string;
}
export declare function $export(connection: IConnection, query: $export.Query): Promise<void>;
export declare namespace $export {
    type Query = Resolved<IAccountingDeferredRevenue.IBalanceQuery>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/revenue-recognition/contracts/export";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: $export.Query) => string;
}
export declare function detail(connection: IConnection, id: string, query: detail.Query): Promise<detail.Output>;
export declare namespace detail {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Output = Primitive<IResponse<IAccountingDeferredRevenue.IContractDetail>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/revenue-recognition/contracts/:id";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (id: string, query: detail.Query) => string;
}
