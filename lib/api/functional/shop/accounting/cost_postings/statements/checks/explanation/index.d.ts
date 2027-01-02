import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../../../libs/shared/src/types/common.type";
import type { IAccounting } from "../../../../../../../../libs/shared/src/types/financial-service/accounting/accounting-common.type";
import type { IAccountingCostStatement } from "../../../../../../../../libs/shared/src/types/financial-service/accounting/accounting-cost-statement.type";
export declare function explain(connection: IConnection, id: string, check_id: string, query: explain.Query, data: explain.Input): Promise<explain.Output>;
export declare namespace explain {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Input = Resolved<IAccountingCostStatement.IExplainCheck>;
    type Output = Primitive<IResponse<IAccountingCostStatement.IResult>>;
    const METADATA: {
        readonly method: "PUT";
        readonly path: "/shop/accounting/cost-postings/statements/:id/checks/:checkId/explanation";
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
    const path: (id: string, check_id: string, query: explain.Query) => string;
}
