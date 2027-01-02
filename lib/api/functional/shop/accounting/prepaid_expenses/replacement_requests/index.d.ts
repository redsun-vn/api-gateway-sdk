import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../libs/shared/src/types/common.type";
import type { IAccounting } from "../../../../../../libs/shared/src/types/financial-service/accounting/accounting-common.type";
import type { IAccountingPrepaidExpense } from "../../../../../../libs/shared/src/types/financial-service/accounting/accounting-prepaid-expense.type";
export declare function request(connection: IConnection, id: string, query: request.Query, data: request.Input): Promise<request.Output>;
export declare namespace request {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Input = Resolved<IAccountingPrepaidExpense.IReplace>;
    type Output = Primitive<IResponse<IAccountingPrepaidExpense.IReplacementRequested>>;
    const METADATA: {
        readonly method: "POST";
        readonly path: "/shop/accounting/prepaid-expenses/:id/replacement-requests";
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
    const path: (id: string, query: request.Query) => string;
}
export declare function approve(connection: IConnection, id: string, request_id: string, query: approve.Query, data: approve.Input): Promise<approve.Output>;
export declare namespace approve {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Input = Resolved<IAccountingPrepaidExpense.IVersioned>;
    type Output = Primitive<IResponse<IAccounting.IDone>>;
    const METADATA: {
        readonly method: "PUT";
        readonly path: "/shop/accounting/prepaid-expenses/:id/replacement-requests/:requestId/approve";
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
    const path: (id: string, request_id: string, query: approve.Query) => string;
}
export declare function reject(connection: IConnection, id: string, request_id: string, query: reject.Query, data: reject.Input): Promise<reject.Output>;
export declare namespace reject {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Input = Resolved<IAccounting.IReason>;
    type Output = Primitive<IResponse<IAccounting.IDone>>;
    const METADATA: {
        readonly method: "PUT";
        readonly path: "/shop/accounting/prepaid-expenses/:id/replacement-requests/:requestId/reject";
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
    const path: (id: string, request_id: string, query: reject.Query) => string;
}
export declare function withdraw(connection: IConnection, id: string, request_id: string, query: withdraw.Query): Promise<withdraw.Output>;
export declare namespace withdraw {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Output = Primitive<IResponse<IAccounting.IDone>>;
    const METADATA: {
        readonly method: "PUT";
        readonly path: "/shop/accounting/prepaid-expenses/:id/replacement-requests/:requestId/withdraw";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (id: string, request_id: string, query: withdraw.Query) => string;
}
