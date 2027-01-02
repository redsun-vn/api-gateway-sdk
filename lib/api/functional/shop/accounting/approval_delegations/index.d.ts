import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../libs/shared/src/types/common.type";
import type { IAccountingApprovalDelegation } from "../../../../../libs/shared/src/types/financial-service/accounting/accounting-approval-delegation.type";
import type { IAccounting } from "../../../../../libs/shared/src/types/financial-service/accounting/accounting-common.type";
export declare function list(connection: IConnection, query: list.Query): Promise<list.Output>;
export declare namespace list {
    type Query = Resolved<IAccountingApprovalDelegation.IQuery>;
    type Output = Primitive<IResponse<IAccountingApprovalDelegation.IList>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/approval-delegations";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: list.Query) => string;
}
export declare function received(connection: IConnection, query: received.Query): Promise<received.Output>;
export declare namespace received {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Output = Primitive<IResponse<IAccountingApprovalDelegation.IReceived>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/approval-delegations/received";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: received.Query) => string;
}
export declare function detail(connection: IConnection, id: string, query: detail.Query): Promise<detail.Output>;
export declare namespace detail {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Output = Primitive<IResponse<IAccountingApprovalDelegation.IDetail>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/approval-delegations/:id";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (id: string, query: detail.Query) => string;
}
export declare function create(connection: IConnection, query: create.Query, data: create.Input): Promise<create.Output>;
export declare namespace create {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Input = Resolved<IAccountingApprovalDelegation.ICreate>;
    type Output = Primitive<IResponse<IAccountingApprovalDelegation.ICreated>>;
    const METADATA: {
        readonly method: "POST";
        readonly path: "/shop/accounting/approval-delegations";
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
    const path: (query: create.Query) => string;
}
export declare function approve(connection: IConnection, id: string, query: approve.Query, data: approve.Input): Promise<approve.Output>;
export declare namespace approve {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Input = Resolved<IAccounting.INote>;
    type Output = Primitive<IResponse<IAccountingApprovalDelegation.IDecided>>;
    const METADATA: {
        readonly method: "PUT";
        readonly path: "/shop/accounting/approval-delegations/:id/approve";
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
    type Input = Resolved<IAccounting.IReason>;
    type Output = Primitive<IResponse<IAccountingApprovalDelegation.IDecided>>;
    const METADATA: {
        readonly method: "PUT";
        readonly path: "/shop/accounting/approval-delegations/:id/reject";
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
export declare function revoke(connection: IConnection, id: string, query: revoke.Query, data: revoke.Input): Promise<revoke.Output>;
export declare namespace revoke {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Input = Resolved<IAccounting.IReason>;
    type Output = Primitive<IResponse<IAccountingApprovalDelegation.IDecided>>;
    const METADATA: {
        readonly method: "PUT";
        readonly path: "/shop/accounting/approval-delegations/:id/revoke";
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
    const path: (id: string, query: revoke.Query) => string;
}
