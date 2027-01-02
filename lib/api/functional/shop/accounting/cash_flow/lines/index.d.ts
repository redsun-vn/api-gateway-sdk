import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../libs/shared/src/types/common.type";
import type { IAccountingCashFlow } from "../../../../../../libs/shared/src/types/financial-service/accounting/accounting-cash-flow.type";
export declare function findLines(connection: IConnection, query: findLines.Query): Promise<findLines.Output>;
export declare namespace findLines {
    type Query = Resolved<IAccountingCashFlow.ILineQuery>;
    type Output = Primitive<IResponse<Array<IAccountingCashFlow.ILine>>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/cash-flow/lines";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: findLines.Query) => string;
}
