import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../libs/shared/src/types/common.type";
import type { IAccountingBankStatement } from "../../../../../../libs/shared/src/types/financial-service/accounting/accounting-bank-statement.type";
import type { IAccounting } from "../../../../../../libs/shared/src/types/financial-service/accounting/accounting-common.type";
export declare function declareQuiet(connection: IConnection, id: string, query: declareQuiet.Query, data: declareQuiet.Input): Promise<declareQuiet.Output>;
export declare namespace declareQuiet {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Input = Resolved<IAccountingBankStatement.IDeclareQuiet>;
    type Output = Primitive<IResponse<IAccountingBankStatement.IQuietDeclared>>;
    const METADATA: {
        readonly method: "PUT";
        readonly path: "/shop/accounting/bank-statements/:id/quiet-days";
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
    const path: (id: string, query: declareQuiet.Query) => string;
}
