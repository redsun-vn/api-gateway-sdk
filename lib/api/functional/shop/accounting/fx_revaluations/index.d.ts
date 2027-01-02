import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../libs/shared/src/types/common.type";
import type { IAccounting } from "../../../../../libs/shared/src/types/financial-service/accounting/accounting-common.type";
import type { IAccountingFxRevaluation } from "../../../../../libs/shared/src/types/financial-service/accounting/accounting-fx-revaluation.type";
export declare function list(connection: IConnection, query: list.Query): Promise<list.Output>;
export declare namespace list {
    type Query = Resolved<IAccountingFxRevaluation.IQuery>;
    type Output = Primitive<IResponse<IAccountingFxRevaluation.IList>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/fx-revaluations";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: list.Query) => string;
}
export declare function preview(connection: IConnection, query: preview.Query): Promise<preview.Output>;
export declare namespace preview {
    type Query = Resolved<IAccountingFxRevaluation.IPreviewQuery>;
    type Output = Primitive<IResponse<IAccountingFxRevaluation.IPreview>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/fx-revaluations/preview";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: preview.Query) => string;
}
export declare function detail(connection: IConnection, id: string, query: detail.Query): Promise<detail.Output>;
export declare namespace detail {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Output = Primitive<IResponse<IAccountingFxRevaluation.IDetail>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/fx-revaluations/:id";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (id: string, query: detail.Query) => string;
}
export declare function run(connection: IConnection, query: run.Query, data: run.Input): Promise<run.Output>;
export declare namespace run {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Input = Resolved<IAccountingFxRevaluation.ICreate>;
    type Output = Primitive<IResponse<IAccountingFxRevaluation.ISaved>>;
    const METADATA: {
        readonly method: "POST";
        readonly path: "/shop/accounting/fx-revaluations";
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
export declare function rerun(connection: IConnection, id: string, query: rerun.Query, data: rerun.Input): Promise<rerun.Output>;
export declare namespace rerun {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Input = Resolved<IAccountingFxRevaluation.IRerun>;
    type Output = Primitive<IResponse<IAccountingFxRevaluation.ISaved>>;
    const METADATA: {
        readonly method: "POST";
        readonly path: "/shop/accounting/fx-revaluations/:id/rerun";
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
    const path: (id: string, query: rerun.Query) => string;
}
export declare function approve(connection: IConnection, id: string, query: approve.Query, data: approve.Input): Promise<approve.Output>;
export declare namespace approve {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Input = Resolved<IAccountingFxRevaluation.ISeen>;
    type Output = Primitive<IResponse<IAccountingFxRevaluation.ISaved>>;
    const METADATA: {
        readonly method: "PUT";
        readonly path: "/shop/accounting/fx-revaluations/:id/approve";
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
    type Input = Resolved<IAccountingFxRevaluation.IReject>;
    type Output = Primitive<IResponse<IAccountingFxRevaluation.ISaved>>;
    const METADATA: {
        readonly method: "PUT";
        readonly path: "/shop/accounting/fx-revaluations/:id/reject";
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
