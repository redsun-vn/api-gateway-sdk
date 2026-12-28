import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../libs/shared/src/types/common.type";
import type { IAccounting } from "../../../../../../libs/shared/src/types/financial-service/accounting/accounting-common.type";
import type { IAccountingDebtAllocation } from "../../../../../../libs/shared/src/types/financial-service/accounting/accounting-debt-allocation.type";
export declare function list(connection: IConnection, query: list.Query): Promise<list.Output>;
export declare namespace list {
    type Query = Resolved<IAccountingDebtAllocation.IQuery>;
    type Output = Primitive<IResponse<IAccountingDebtAllocation.IList>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/debt-settlements/allocations";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: list.Query) => string;
}
export declare function useAdvance(connection: IConnection, query: useAdvance.Query, data: useAdvance.Input): Promise<useAdvance.Output>;
export declare namespace useAdvance {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Input = Resolved<IAccountingDebtAllocation.IUseAdvance>;
    type Output = Primitive<IResponse<IAccountingDebtAllocation.IAdvanceUsed>>;
    const METADATA: {
        readonly method: "POST";
        readonly path: "/shop/accounting/debt-settlements/allocations";
        readonly request: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 201;
    };
    const path: (query: useAdvance.Query) => string;
}
export declare function move(connection: IConnection, debtId: string, query: move.Query, data: move.Input): Promise<move.Output>;
export declare namespace move {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Input = Resolved<IAccountingDebtAllocation.IMove>;
    type Output = Primitive<IResponse<IAccountingDebtAllocation.IMoved>>;
    const METADATA: {
        readonly method: "PUT";
        readonly path: "/shop/accounting/debt-settlements/allocations/:debtId/move";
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
    const path: (debtId: string, query: move.Query) => string;
}
