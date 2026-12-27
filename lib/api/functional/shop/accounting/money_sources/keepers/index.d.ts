import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../libs/shared/src/types/common.type";
import type { IAccounting } from "../../../../../../libs/shared/src/types/financial-service/accounting/accounting-common.type";
import type { IAccountingMoneySource } from "../../../../../../libs/shared/src/types/financial-service/accounting/accounting-money-source.type";
export declare function change(connection: IConnection, id: string, query: change.Query, data: change.Input): Promise<change.Output>;
export declare namespace change {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Input = Resolved<IAccountingMoneySource.IChangeKeepers>;
    type Output = Primitive<IResponse<IAccountingMoneySource.IKeeperOutcome>>;
    const METADATA: {
        readonly method: "PUT";
        readonly path: "/shop/accounting/money-sources/:id/keepers";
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
    const path: (id: string, query: change.Query) => string;
}
