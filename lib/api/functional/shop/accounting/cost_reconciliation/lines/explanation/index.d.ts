import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../../libs/shared/src/types/common.type";
import type { IAccounting } from "../../../../../../../libs/shared/src/types/financial-service/accounting/accounting-common.type";
import type { IAccountingCostReconciliation } from "../../../../../../../libs/shared/src/types/financial-service/accounting/accounting-cost-report.type";
export declare function explain(connection: IConnection, id: string, query: explain.Query, data: explain.Input): Promise<explain.Output>;
export declare namespace explain {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Input = Resolved<IAccountingCostReconciliation.IExplain>;
    type Output = Primitive<IResponse<IAccountingCostReconciliation.IExplained>>;
    const METADATA: {
        readonly method: "PUT";
        readonly path: "/shop/accounting/cost-reconciliation/lines/:id/explanation";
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
    const path: (id: string, query: explain.Query) => string;
}
