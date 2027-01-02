import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../libs/shared/src/types/common.type";
import type { IAccounting } from "../../../../../../libs/shared/src/types/financial-service/accounting/accounting-common.type";
import type { IAccountingPeriodClose } from "../../../../../../libs/shared/src/types/financial-service/accounting/accounting-period-close.type";
export * as tasks from "./tasks";
export * as complete from "./complete";
export declare function checklist(connection: IConnection, periodId: string, query: checklist.Query): Promise<checklist.Output>;
export declare namespace checklist {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Output = Primitive<IResponse<IAccountingPeriodClose.IChecklist>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/period-closings/:periodId/checklist";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (periodId: string, query: checklist.Query) => string;
}
