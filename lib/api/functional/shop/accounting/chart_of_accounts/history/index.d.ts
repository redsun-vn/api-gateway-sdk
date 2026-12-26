import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../libs/shared/src/types/common.type";
import type { IAccounting } from "../../../../../../libs/shared/src/types/financial-service/accounting/accounting-common.type";
export declare function historyOfAll(connection: IConnection, query: historyOfAll.Query): Promise<historyOfAll.Output>;
export declare namespace historyOfAll {
    type Query = Resolved<IAccounting.IPageQuery>;
    type Output = Primitive<IResponse<IAccounting.IChangeList>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/chart-of-accounts/history";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: historyOfAll.Query) => string;
}
export declare function history(connection: IConnection, id: string, query: history.Query): Promise<history.Output>;
export declare namespace history {
    type Query = Resolved<IAccounting.IPageQuery>;
    type Output = Primitive<IResponse<IAccounting.IChangeList>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/chart-of-accounts/:id/history";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (id: string, query: history.Query) => string;
}
