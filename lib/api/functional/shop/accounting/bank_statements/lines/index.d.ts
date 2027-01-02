import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../libs/shared/src/types/common.type";
import type { IAccountingBankStatement } from "../../../../../../libs/shared/src/types/financial-service/accounting/accounting-bank-statement.type";
import type { IAccounting } from "../../../../../../libs/shared/src/types/financial-service/accounting/accounting-common.type";
export * as draft_vouchers from "./draft_vouchers";
export * as draft_transfers from "./draft_transfers";
export declare function update(connection: IConnection, id: string, lineId: string, query: update.Query, data: update.Input): Promise<update.Output>;
export declare namespace update {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Input = Resolved<IAccountingBankStatement.IUpdateLine>;
    type Output = Primitive<IResponse<IAccounting.IDone>>;
    const METADATA: {
        readonly method: "PUT";
        readonly path: "/shop/accounting/bank-statements/:id/lines/:lineId";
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
    const path: (id: string, lineId: string, query: update.Query) => string;
}
export declare function match(connection: IConnection, id: string, lineId: string, query: match.Query, data: match.Input): Promise<match.Output>;
export declare namespace match {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Input = Resolved<IAccountingBankStatement.IMatch>;
    type Output = Primitive<IResponse<IAccountingBankStatement.IMatched>>;
    const METADATA: {
        readonly method: "PUT";
        readonly path: "/shop/accounting/bank-statements/:id/lines/:lineId/match";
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
    const path: (id: string, lineId: string, query: match.Query) => string;
}
export declare function unmatch(connection: IConnection, id: string, lineId: string, query: unmatch.Query): Promise<unmatch.Output>;
export declare namespace unmatch {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Output = Primitive<IResponse<IAccountingBankStatement.IUnmatched>>;
    const METADATA: {
        readonly method: "PUT";
        readonly path: "/shop/accounting/bank-statements/:id/lines/:lineId/unmatch";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (id: string, lineId: string, query: unmatch.Query) => string;
}
