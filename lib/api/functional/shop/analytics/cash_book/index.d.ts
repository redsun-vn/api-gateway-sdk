import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IAnalyticsCashBook } from "../../../../../libs/shared/src/types/analytics-service/ianalytics-cash-book.type";
import type { IAnalyticsPage } from "../../../../../libs/shared/src/types/analytics-service/ianalytics-common.type";
import type { IQuery, IResponse } from "../../../../../libs/shared/src/types/common.type";
export declare function cashBook(connection: IConnection, query: cashBook.Query): Promise<cashBook.Output>;
export declare namespace cashBook {
    type Query = Resolved<IQuery>;
    type Output = Primitive<IResponse<IAnalyticsPage<IAnalyticsCashBook.ICashBookItem>>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/analytics/cash-book";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: cashBook.Query) => string;
}
