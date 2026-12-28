import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../libs/shared/src/types/common.type";
import type { IAccounting } from "../../../../../libs/shared/src/types/financial-service/accounting/accounting-common.type";
import type { IAccountingDebtAssignment } from "../../../../../libs/shared/src/types/financial-service/accounting/accounting-debt-assignment.type";
export declare function list(connection: IConnection, query: list.Query): Promise<list.Output>;
export declare namespace list {
    type Query = Resolved<IAccountingDebtAssignment.IQuery>;
    type Output = Primitive<IResponse<IAccountingDebtAssignment.IList>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/debt-assignments";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: list.Query) => string;
}
export declare function history(connection: IConnection, query: history.Query): Promise<history.Output>;
export declare namespace history {
    type Query = Resolved<IAccountingDebtAssignment.IHistoryQuery>;
    type Output = Primitive<IResponse<IAccountingDebtAssignment.IHistory>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/debt-assignments/history";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: history.Query) => string;
}
export declare function documents(connection: IConnection, query: documents.Query): Promise<documents.Output>;
export declare namespace documents {
    type Query = Resolved<IAccountingDebtAssignment.IDocumentQuery>;
    type Output = Primitive<IResponse<Array<IAccountingDebtAssignment.IDocument>>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/debt-assignments/documents";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: documents.Query) => string;
}
export declare function assign(connection: IConnection, query: assign.Query, data: assign.Input): Promise<assign.Output>;
export declare namespace assign {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Input = Resolved<IAccountingDebtAssignment.IAssign>;
    type Output = Primitive<IResponse<IAccountingDebtAssignment.IAssigned>>;
    const METADATA: {
        readonly method: "PUT";
        readonly path: "/shop/accounting/debt-assignments";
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
    const path: (query: assign.Query) => string;
}
