import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../libs/shared/src/types/common.type";
import type { IAccountingBankStatement } from "../../../../../libs/shared/src/types/financial-service/accounting/accounting-bank-statement.type";
import type { IAccounting } from "../../../../../libs/shared/src/types/financial-service/accounting/accounting-common.type";
export declare function list(connection: IConnection, query: list.Query): Promise<list.Output>;
export declare namespace list {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Output = Primitive<IResponse<Array<IAccountingBankStatement.ITemplate>>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/bank-statement-templates";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: list.Query) => string;
}
export declare function save(connection: IConnection, id: string, query: save.Query, data: save.Input): Promise<save.Output>;
export declare namespace save {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Input = Resolved<IAccountingBankStatement.ITemplateSave>;
    type Output = Primitive<IResponse<IAccounting.IDone>>;
    const METADATA: {
        readonly method: "PUT";
        readonly path: "/shop/accounting/bank-statement-templates/:bankCode";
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
    const path: (id: string, query: save.Query) => string;
}
export declare function remove(connection: IConnection, id: string, query: remove.Query): Promise<remove.Output>;
export declare namespace remove {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Output = Primitive<IResponse<IAccounting.IDone>>;
    const METADATA: {
        readonly method: "DELETE";
        readonly path: "/shop/accounting/bank-statement-templates/:bankCode";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (id: string, query: remove.Query) => string;
}
