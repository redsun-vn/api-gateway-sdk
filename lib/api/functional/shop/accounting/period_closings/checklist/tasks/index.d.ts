import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../../libs/shared/src/types/common.type";
import type { IAccounting } from "../../../../../../../libs/shared/src/types/financial-service/accounting/accounting-common.type";
import type { IAccountingPeriodClose } from "../../../../../../../libs/shared/src/types/financial-service/accounting/accounting-period-close.type";
export declare function create(connection: IConnection, periodId: string, query: create.Query): Promise<create.Output>;
export declare namespace create {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Output = Primitive<IResponse<IAccountingPeriodClose.ITasksCreated>>;
    const METADATA: {
        readonly method: "POST";
        readonly path: "/shop/accounting/period-closings/:periodId/checklist/tasks";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 201;
    };
    const path: (periodId: string, query: create.Query) => string;
}
