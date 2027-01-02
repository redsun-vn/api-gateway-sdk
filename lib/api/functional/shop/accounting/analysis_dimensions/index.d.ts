import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../libs/shared/src/types/common.type";
import type { IAccountingAnalysisDimension } from "../../../../../libs/shared/src/types/financial-service/accounting/accounting-analysis-dimension.type";
import type { IAccounting } from "../../../../../libs/shared/src/types/financial-service/accounting/accounting-common.type";
export * as rebuild_balances from "./rebuild_balances";
export declare function overview(connection: IConnection, query: overview.Query): Promise<overview.Output>;
export declare namespace overview {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Output = Primitive<IResponse<IAccountingAnalysisDimension.IOverview>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/analysis-dimensions";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: overview.Query) => string;
}
export declare function options(connection: IConnection, query: options.Query): Promise<options.Output>;
export declare namespace options {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Output = Primitive<IResponse<IAccountingAnalysisDimension.IOptions>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/analysis-dimensions/options";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: options.Query) => string;
}
export declare function history(connection: IConnection, query: history.Query): Promise<history.Output>;
export declare namespace history {
    type Query = Resolved<IAccounting.IPageQuery>;
    type Output = Primitive<IResponse<IAccounting.IChangeList>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/analysis-dimensions/history";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: history.Query) => string;
}
export declare function save(connection: IConnection, query: save.Query, data: save.Input): Promise<save.Output>;
export declare namespace save {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Input = Resolved<IAccountingAnalysisDimension.ISave>;
    type Output = Primitive<IResponse<IAccountingAnalysisDimension.ISaved>>;
    const METADATA: {
        readonly method: "PUT";
        readonly path: "/shop/accounting/analysis-dimensions";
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
    const path: (query: save.Query) => string;
}
