import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../../libs/shared/src/types/common.type";
import type { IAccounting } from "../../../../../../../libs/shared/src/types/financial-service/accounting/accounting-common.type";
import type { IAccountingSetup } from "../../../../../../../libs/shared/src/types/financial-service/accounting/accounting-setup.type";
export declare function approveOverwrite(connection: IConnection, id: string, query: approveOverwrite.Query, data: approveOverwrite.Input): Promise<approveOverwrite.Output>;
export declare namespace approveOverwrite {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Input = Resolved<IAccounting.INote>;
    type Output = Primitive<IResponse<IAccountingSetup.IOverwritten>>;
    const METADATA: {
        readonly method: "PUT";
        readonly path: "/shop/accounting/ledger-maintenance/balance-checks/:id/approve";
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
    const path: (id: string, query: approveOverwrite.Query) => string;
}
