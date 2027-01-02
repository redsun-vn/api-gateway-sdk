import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../libs/shared/src/types/common.type";
import type { IAccounting } from "../../../../../libs/shared/src/types/financial-service/accounting/accounting-common.type";
import type { IAccountingPeriodClose } from "../../../../../libs/shared/src/types/financial-service/accounting/accounting-period-close.type";
export * as checklist from "./checklist";
export * as schedule from "./schedule";
export * as snapshots from "./snapshots";
export declare function overview(connection: IConnection, query: overview.Query): Promise<overview.Output>;
export declare namespace overview {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Output = Primitive<IResponse<IAccountingPeriodClose.IOverview>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/period-closings";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: overview.Query) => string;
}
