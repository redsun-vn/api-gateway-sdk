import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../../libs/shared/src/types/common.type";
import type { IAccountingCostReconciliation } from "../../../../../../../libs/shared/src/types/financial-service/accounting/accounting-cost-report.type";
export declare function findExplanations(connection: IConnection, id: string, query: findExplanations.Query): Promise<findExplanations.Output>;
export declare namespace findExplanations {
    type Query = Resolved<IAccountingCostReconciliation.IQuery>;
    type Output = Primitive<IResponse<Array<IAccountingCostReconciliation.IExplanation>>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/cost-reconciliation/lines/:id/explanations";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (id: string, query: findExplanations.Query) => string;
}
