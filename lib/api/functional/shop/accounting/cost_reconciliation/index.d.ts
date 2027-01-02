import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../libs/shared/src/types/common.type";
import type { IAccountingCostReconciliation } from "../../../../../libs/shared/src/types/financial-service/accounting/accounting-cost-report.type";
export * as lines from "./lines";
export declare function find(connection: IConnection, query: find.Query): Promise<find.Output>;
export declare namespace find {
    type Query = Resolved<IAccountingCostReconciliation.IQuery>;
    type Output = Primitive<IResponse<IAccountingCostReconciliation.IReport>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/cost-reconciliation";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: find.Query) => string;
}
