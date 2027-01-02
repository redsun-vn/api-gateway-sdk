import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../libs/shared/src/types/common.type";
import type { IAccountingClosingEntry } from "../../../../../libs/shared/src/types/financial-service/accounting/accounting-closing-entry.type";
import type { IAccounting } from "../../../../../libs/shared/src/types/financial-service/accounting/accounting-common.type";
export * as tax_suggestion from "./tax_suggestion";
export declare function recalculate(connection: IConnection, id: string, query: recalculate.Query, data: recalculate.Input): Promise<recalculate.Output>;
export declare namespace recalculate {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Input = Resolved<IAccountingClosingEntry.ISeen>;
    type Output = Primitive<IResponse<IAccountingClosingEntry.ISaved>>;
    const METADATA: {
        readonly method: "PUT";
        readonly path: "/shop/accounting/closing-runs/:id/recalculate";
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
    const path: (id: string, query: recalculate.Query) => string;
}
export declare function submit(connection: IConnection, id: string, query: submit.Query, data: submit.Input): Promise<submit.Output>;
export declare namespace submit {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Input = Resolved<IAccountingClosingEntry.ISeen>;
    type Output = Primitive<IResponse<IAccountingClosingEntry.ISaved>>;
    const METADATA: {
        readonly method: "PUT";
        readonly path: "/shop/accounting/closing-runs/:id/submit";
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
    const path: (id: string, query: submit.Query) => string;
}
export declare function post(connection: IConnection, id: string, query: post.Query, data: post.Input): Promise<post.Output>;
export declare namespace post {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Input = Resolved<IAccountingClosingEntry.ISeen>;
    type Output = Primitive<IResponse<IAccountingClosingEntry.ISaved>>;
    const METADATA: {
        readonly method: "PUT";
        readonly path: "/shop/accounting/closing-runs/:id/post";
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
    const path: (id: string, query: post.Query) => string;
}
export declare function rerun(connection: IConnection, id: string, query: rerun.Query, data: rerun.Input): Promise<rerun.Output>;
export declare namespace rerun {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Input = Resolved<IAccountingClosingEntry.ISeen>;
    type Output = Primitive<IResponse<IAccountingClosingEntry.ISaved>>;
    const METADATA: {
        readonly method: "PUT";
        readonly path: "/shop/accounting/closing-runs/:id/rerun";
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
    const path: (id: string, query: rerun.Query) => string;
}
export declare function approve(connection: IConnection, id: string, query: approve.Query, data: approve.Input): Promise<approve.Output>;
export declare namespace approve {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Input = Resolved<IAccountingClosingEntry.ISeen>;
    type Output = Primitive<IResponse<IAccountingClosingEntry.ISaved>>;
    const METADATA: {
        readonly method: "PUT";
        readonly path: "/shop/accounting/closing-runs/:id/approve";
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
    type Input = Resolved<IAccountingClosingEntry.IReject>;
    type Output = Primitive<IResponse<IAccountingClosingEntry.ISaved>>;
    const METADATA: {
        readonly method: "PUT";
        readonly path: "/shop/accounting/closing-runs/:id/reject";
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
export declare function list(connection: IConnection, query: list.Query): Promise<list.Output>;
export declare namespace list {
    type Query = Resolved<IAccountingClosingEntry.IQuery>;
    type Output = Primitive<IResponse<IAccountingClosingEntry.IList>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/closing-runs";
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
    type Output = Primitive<IResponse<IAccountingClosingEntry.IDetail>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/closing-runs/:id";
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
    type Input = Resolved<IAccountingClosingEntry.ICreate>;
    type Output = Primitive<IResponse<IAccountingClosingEntry.ISaved>>;
    const METADATA: {
        readonly method: "POST";
        readonly path: "/shop/accounting/closing-runs";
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
export declare function update(connection: IConnection, id: string, query: update.Query, data: update.Input): Promise<update.Output>;
export declare namespace update {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Input = Resolved<IAccountingClosingEntry.IUpdate>;
    type Output = Primitive<IResponse<IAccountingClosingEntry.ISaved>>;
    const METADATA: {
        readonly method: "PUT";
        readonly path: "/shop/accounting/closing-runs/:id";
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
    const path: (id: string, query: update.Query) => string;
}
export declare function cancel(connection: IConnection, id: string, query: cancel.Query, data: cancel.Input): Promise<cancel.Output>;
export declare namespace cancel {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Input = Resolved<IAccountingClosingEntry.ISeen>;
    type Output = Primitive<IResponse<IAccounting.IDone>>;
    const METADATA: {
        readonly method: "DELETE";
        readonly path: "/shop/accounting/closing-runs/:id";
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
    const path: (id: string, query: cancel.Query) => string;
}
