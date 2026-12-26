import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../libs/shared/src/types/common.type";
import type { IAccountingDashboard } from "../../../../../libs/shared/src/types/financial-service/accounting/accounting-dashboard.type";
export declare function find(connection: IConnection, query: find.Query): Promise<find.Output>;
export declare namespace find {
    type Query = Resolved<IAccountingDashboard.IQuery>;
    type Output = Primitive<IResponse<IAccountingDashboard.IDashboard>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/dashboard";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: find.Query) => string;
}
