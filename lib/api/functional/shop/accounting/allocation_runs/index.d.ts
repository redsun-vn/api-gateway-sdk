import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../libs/shared/src/types/common.type";
import type { IAccounting } from "../../../../../libs/shared/src/types/financial-service/accounting/accounting-common.type";
import type { IAccountingCostAllocation } from "../../../../../libs/shared/src/types/financial-service/accounting/accounting-cost-allocation.type";
export * as reversal_requests from "./reversal_requests";
export declare function reverse(connection: IConnection, id: string, query: reverse.Query, data: reverse.Input): Promise<reverse.Output>;
export declare namespace reverse {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Input = Resolved<IAccountingCostAllocation.IRefuse>;
    type Output = Primitive<IResponse<IAccountingCostAllocation.ISaved>>;
    const METADATA: {
        readonly method: "PUT";
        readonly path: "/shop/accounting/allocation-runs/:id/reverse";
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
    const path: (id: string, query: reverse.Query) => string;
}
export declare function list(connection: IConnection, query: list.Query): Promise<list.Output>;
export declare namespace list {
    type Query = Resolved<IAccountingCostAllocation.IRunQuery>;
    type Output = Primitive<IResponse<IAccountingCostAllocation.IRunList>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/allocation-runs";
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
    type Output = Primitive<IResponse<IAccountingCostAllocation.IDetail>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/allocation-runs/:id";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (id: string, query: detail.Query) => string;
}
export declare function print(connection: IConnection, id: string, query: print.Query): Promise<print.Output>;
export declare namespace print {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Output = Primitive<IResponse<IAccountingCostAllocation.IPrint>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/allocation-runs/:id/print";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (id: string, query: print.Query) => string;
}
export declare function preview(connection: IConnection, query: preview.Query, data: preview.Input): Promise<preview.Output>;
export declare namespace preview {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Input = Resolved<IAccountingCostAllocation.ICreate>;
    type Output = Primitive<IResponse<IAccountingCostAllocation.IPreview>>;
    const METADATA: {
        readonly method: "POST";
        readonly path: "/shop/accounting/allocation-runs/preview";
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
    const path: (query: preview.Query) => string;
}
export declare function run(connection: IConnection, query: run.Query, data: run.Input): Promise<run.Output>;
export declare namespace run {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Input = Resolved<IAccountingCostAllocation.ICreate>;
    type Output = Primitive<IResponse<IAccountingCostAllocation.ISaved>>;
    const METADATA: {
        readonly method: "POST";
        readonly path: "/shop/accounting/allocation-runs";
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
    const path: (query: run.Query) => string;
}
export declare function approve(connection: IConnection, id: string, query: approve.Query, data: approve.Input): Promise<approve.Output>;
export declare namespace approve {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Input = Resolved<IAccountingCostAllocation.IApprove>;
    type Output = Primitive<IResponse<IAccountingCostAllocation.ISaved>>;
    const METADATA: {
        readonly method: "PUT";
        readonly path: "/shop/accounting/allocation-runs/:id/approve";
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
    const path: (id: string, query: approve.Query) => string;
}
export declare function reject(connection: IConnection, id: string, query: reject.Query, data: reject.Input): Promise<reject.Output>;
export declare namespace reject {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Input = Resolved<IAccountingCostAllocation.IRefuse>;
    type Output = Primitive<IResponse<IAccountingCostAllocation.ISaved>>;
    const METADATA: {
        readonly method: "PUT";
        readonly path: "/shop/accounting/allocation-runs/:id/reject";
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
    const path: (id: string, query: reject.Query) => string;
}
