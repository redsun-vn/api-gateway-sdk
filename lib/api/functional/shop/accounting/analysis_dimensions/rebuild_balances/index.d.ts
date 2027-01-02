import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../libs/shared/src/types/common.type";
import type { IAccountingAnalysisDimension } from "../../../../../../libs/shared/src/types/financial-service/accounting/accounting-analysis-dimension.type";
import type { IAccounting } from "../../../../../../libs/shared/src/types/financial-service/accounting/accounting-common.type";
export declare function rebuilds(connection: IConnection, query: rebuilds.Query): Promise<rebuilds.Output>;
export declare namespace rebuilds {
    type Query = Resolved<IAccountingAnalysisDimension.IRebuildQuery>;
    type Output = Primitive<IResponse<IAccountingAnalysisDimension.IRebuildList>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/analysis-dimensions/rebuild-balances";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: rebuilds.Query) => string;
}
export declare function rebuild(connection: IConnection, query: rebuild.Query, data: rebuild.Input): Promise<rebuild.Output>;
export declare namespace rebuild {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Input = Resolved<IAccountingAnalysisDimension.IRebuild>;
    type Output = Primitive<IResponse<IAccountingAnalysisDimension.IRebuilt>>;
    const METADATA: {
        readonly method: "POST";
        readonly path: "/shop/accounting/analysis-dimensions/rebuild-balances";
        readonly request: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 201;
    };
    const path: (query: rebuild.Query) => string;
}
