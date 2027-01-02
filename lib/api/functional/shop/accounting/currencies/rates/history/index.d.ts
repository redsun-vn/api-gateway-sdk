import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../../libs/shared/src/types/common.type";
import type { IAccounting } from "../../../../../../../libs/shared/src/types/financial-service/accounting/accounting-common.type";
import type { IAccountingCurrency } from "../../../../../../../libs/shared/src/types/financial-service/accounting/accounting-currency.type";
export declare function rateHistory(connection: IConnection, id: string, query: rateHistory.Query): Promise<rateHistory.Output>;
export declare namespace rateHistory {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Output = Primitive<IResponse<IAccountingCurrency.IRateHistory>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/currencies/rates/:id/history";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (id: string, query: rateHistory.Query) => string;
}
