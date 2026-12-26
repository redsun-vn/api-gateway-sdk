import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../libs/shared/src/types/common.type";
import type { IAccounting } from "../../../../../../libs/shared/src/types/financial-service/accounting/accounting-common.type";
import type { IAccountingSetup } from "../../../../../../libs/shared/src/types/financial-service/accounting/accounting-setup.type";
export declare function recalculate(connection: IConnection, query: recalculate.Query): Promise<recalculate.Output>;
export declare namespace recalculate {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Output = Primitive<IResponse<IAccountingSetup.IBalanceCheck>>;
    const METADATA: {
        readonly method: "POST";
        readonly path: "/shop/accounting/ledger-maintenance/recalculate-balances";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 201;
    };
    const path: (query: recalculate.Query) => string;
}
