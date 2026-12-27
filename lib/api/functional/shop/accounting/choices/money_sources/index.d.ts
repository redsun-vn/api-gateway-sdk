import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../libs/shared/src/types/common.type";
import type { IAccountingChart } from "../../../../../../libs/shared/src/types/financial-service/accounting/accounting-chart.type";
import type { IAccounting } from "../../../../../../libs/shared/src/types/financial-service/accounting/accounting-common.type";
export declare function moneySources(connection: IConnection, query: moneySources.Query): Promise<moneySources.Output>;
export declare namespace moneySources {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Output = Primitive<IResponse<Array<IAccountingChart.IMoneySourceOption>>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/choices/money-sources";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: moneySources.Query) => string;
}
