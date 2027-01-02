import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../libs/shared/src/types/common.type";
import type { IAccounting } from "../../../../../libs/shared/src/types/financial-service/accounting/accounting-common.type";
import type { IAccountingCreditLimit } from "../../../../../libs/shared/src/types/financial-service/accounting/accounting-credit-limit.type";
export declare function requests(connection: IConnection, query: requests.Query): Promise<requests.Output>;
export declare namespace requests {
    type Query = Resolved<IAccountingCreditLimit.IRequestQuery>;
    type Output = Primitive<IResponse<IAccountingCreditLimit.IRequestList>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/credit-limit-requests";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: requests.Query) => string;
}
export declare function request(connection: IConnection, id: string, query: request.Query): Promise<request.Output>;
export declare namespace request {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Output = Primitive<IResponse<IAccountingCreditLimit.IRequestDetail>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/credit-limit-requests/:id";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (id: string, query: request.Query) => string;
}
export declare function create(connection: IConnection, query: create.Query, data: create.Input): Promise<create.Output>;
export declare namespace create {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Input = Resolved<IAccountingCreditLimit.IRequestCreate>;
    type Output = Primitive<IResponse<IAccountingCreditLimit.ISaved>>;
    const METADATA: {
        readonly method: "POST";
        readonly path: "/shop/accounting/credit-limit-requests";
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
export declare function update(connection: IConnection, id: string, query: update.Query, data: update.Input): Promise<update.Output>;
export declare namespace update {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Input = Resolved<IAccountingCreditLimit.IRequestUpdate>;
    type Output = Primitive<IResponse<IAccountingCreditLimit.ISaved>>;
    const METADATA: {
        readonly method: "PUT";
        readonly path: "/shop/accounting/credit-limit-requests/:id";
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
export declare function submit(connection: IConnection, id: string, query: submit.Query, data: submit.Input): Promise<submit.Output>;
export declare namespace submit {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Input = Resolved<IAccountingCreditLimit.IVersioned>;
    type Output = Primitive<IResponse<IAccountingCreditLimit.ISubmitted>>;
    const METADATA: {
        readonly method: "PUT";
        readonly path: "/shop/accounting/credit-limit-requests/:id/submit";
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
export declare function withdraw(connection: IConnection, id: string, query: withdraw.Query): Promise<withdraw.Output>;
export declare namespace withdraw {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Output = Primitive<IResponse<IAccounting.IDone>>;
    const METADATA: {
        readonly method: "PUT";
        readonly path: "/shop/accounting/credit-limit-requests/:id/withdraw";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (id: string, query: withdraw.Query) => string;
}
export declare function approve(connection: IConnection, id: string, query: approve.Query, data: approve.Input): Promise<approve.Output>;
export declare namespace approve {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Input = Resolved<IAccountingCreditLimit.IVersioned>;
    type Output = Primitive<IResponse<IAccountingCreditLimit.IApproved>>;
    const METADATA: {
        readonly method: "PUT";
        readonly path: "/shop/accounting/credit-limit-requests/:id/approve";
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
    type Output = Primitive<IResponse<IAccounting.IDone>>;
    const METADATA: {
        readonly method: "PUT";
        readonly path: "/shop/accounting/credit-limit-requests/:id/reject";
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
export declare function cancel(connection: IConnection, id: string, query: cancel.Query): Promise<cancel.Output>;
export declare namespace cancel {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Output = Primitive<IResponse<IAccounting.IDone>>;
    const METADATA: {
        readonly method: "DELETE";
        readonly path: "/shop/accounting/credit-limit-requests/:id";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (id: string, query: cancel.Query) => string;
}
