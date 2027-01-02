import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../libs/shared/src/types/common.type";
import type { IAccounting } from "../../../../../../libs/shared/src/types/financial-service/accounting/accounting-common.type";
import type { IAccountingOpeningBalance } from "../../../../../../libs/shared/src/types/financial-service/accounting/accounting-opening-balance.type";
export declare function onLedger(connection: IConnection, query: onLedger.Query): Promise<onLedger.Output>;
export declare namespace onLedger {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Output = Primitive<IResponse<IAccountingOpeningBalance.IOnLedger>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/opening-balances/on-ledger";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: onLedger.Query) => string;
}
