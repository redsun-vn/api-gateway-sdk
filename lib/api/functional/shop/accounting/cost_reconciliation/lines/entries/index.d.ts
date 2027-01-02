import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../../libs/shared/src/types/common.type";
import type { IAccountingCostReconciliation } from "../../../../../../../libs/shared/src/types/financial-service/accounting/accounting-cost-report.type";
export declare function findEntries(connection: IConnection, id: string, query: findEntries.Query): Promise<findEntries.Output>;
export declare namespace findEntries {
    type Query = Resolved<IAccountingCostReconciliation.IQuery>;
    type Output = Primitive<IResponse<IAccountingCostReconciliation.IEntryList>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/cost-reconciliation/lines/:id/entries";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (id: string, query: findEntries.Query) => string;
}
