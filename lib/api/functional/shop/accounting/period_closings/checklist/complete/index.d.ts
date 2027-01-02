import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../../libs/shared/src/types/common.type";
import type { IAccounting } from "../../../../../../../libs/shared/src/types/financial-service/accounting/accounting-common.type";
import type { IAccountingPeriodClose } from "../../../../../../../libs/shared/src/types/financial-service/accounting/accounting-period-close.type";
export declare function completeStep(connection: IConnection, periodId: string, step: number, query: completeStep.Query, data: completeStep.Input): Promise<completeStep.Output>;
export declare namespace completeStep {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Input = Resolved<IAccountingPeriodClose.IComplete>;
    type Output = Primitive<IResponse<IAccounting.IDone>>;
    const METADATA: {
        readonly method: "PUT";
        readonly path: "/shop/accounting/period-closings/:periodId/checklist/:step/complete";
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
    const path: (periodId: string, step: number, query: completeStep.Query) => string;
}
export declare function undoStep(connection: IConnection, periodId: string, step: number, query: undoStep.Query): Promise<undoStep.Output>;
export declare namespace undoStep {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Output = Primitive<IResponse<IAccounting.IDone>>;
    const METADATA: {
        readonly method: "DELETE";
        readonly path: "/shop/accounting/period-closings/:periodId/checklist/:step/complete";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (periodId: string, step: number, query: undoStep.Query) => string;
}
