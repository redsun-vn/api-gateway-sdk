import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../libs/shared/src/types/common.type";
import type { IAccountingCostSheet } from "../../../../../libs/shared/src/types/financial-service/accounting/accounting-cost-report.type";
export declare function find(connection: IConnection, query: find.Query): Promise<find.Output>;
export declare namespace find {
    type Query = Resolved<IAccountingCostSheet.IQuery>;
    type Output = Primitive<IResponse<IAccountingCostSheet.ISheet>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/cost-sheets";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: find.Query) => string;
}
export declare function $export(connection: IConnection, query: $export.Query): Promise<void>;
export declare namespace $export {
    type Query = Resolved<IAccountingCostSheet.IQuery>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/cost-sheets/export";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: $export.Query) => string;
}
