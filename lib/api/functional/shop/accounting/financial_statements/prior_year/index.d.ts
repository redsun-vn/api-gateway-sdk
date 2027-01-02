import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../libs/shared/src/types/common.type";
import type { IAccounting } from "../../../../../../libs/shared/src/types/financial-service/accounting/accounting-common.type";
import type { IAccountingStatementSet } from "../../../../../../libs/shared/src/types/financial-service/accounting/accounting-statement-set.type";
export * as attachments from "./attachments";
export declare function priorYear(connection: IConnection, id: string, query: priorYear.Query): Promise<priorYear.Output>;
export declare namespace priorYear {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Output = Primitive<IResponse<IAccountingStatementSet.IPriorYear>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/financial-statements/:id/prior-year";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (id: string, query: priorYear.Query) => string;
}
export declare function savePriorYear(connection: IConnection, id: string, query: savePriorYear.Query, data: savePriorYear.Input): Promise<savePriorYear.Output>;
export declare namespace savePriorYear {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Input = Resolved<IAccountingStatementSet.IPriorYearSave>;
    type Output = Primitive<IResponse<IAccountingStatementSet.ISaved>>;
    const METADATA: {
        readonly method: "PUT";
        readonly path: "/shop/accounting/financial-statements/:id/prior-year";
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
    const path: (id: string, query: savePriorYear.Query) => string;
}
