import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../libs/shared/src/types/common.type";
import type { IAccounting } from "../../../../../../libs/shared/src/types/financial-service/accounting/accounting-common.type";
import type { IAccountingStatementSet } from "../../../../../../libs/shared/src/types/financial-service/accounting/accounting-statement-set.type";
export declare function editAgain(connection: IConnection, id: string, query: editAgain.Query, data: editAgain.Input): Promise<editAgain.Output>;
export declare namespace editAgain {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Input = Resolved<IAccountingStatementSet.ISeen>;
    type Output = Primitive<IResponse<IAccountingStatementSet.ISaved>>;
    const METADATA: {
        readonly method: "PUT";
        readonly path: "/shop/accounting/financial-statements/:id/edit-again";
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
    const path: (id: string, query: editAgain.Query) => string;
}
