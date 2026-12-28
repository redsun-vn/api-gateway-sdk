import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../libs/shared/src/types/common.type";
import type { IAccountingCashCount } from "../../../../../../libs/shared/src/types/financial-service/accounting/accounting-cash-count.type";
export declare function countFigures(connection: IConnection, query: countFigures.Query): Promise<countFigures.Output>;
export declare namespace countFigures {
    type Query = Resolved<IAccountingCashCount.IFigureQuery>;
    type Output = Primitive<IResponse<IAccountingCashCount.IFigures>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/cash-ledger/cash-count";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: countFigures.Query) => string;
}
