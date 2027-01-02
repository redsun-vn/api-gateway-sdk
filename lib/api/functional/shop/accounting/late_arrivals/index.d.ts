import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../libs/shared/src/types/common.type";
import type { IAccountingLateArrival } from "../../../../../libs/shared/src/types/financial-service/accounting/accounting-late-arrival.type";
export declare function list(connection: IConnection, query: list.Query): Promise<list.Output>;
export declare namespace list {
    type Query = Resolved<IAccountingLateArrival.IQuery>;
    type Output = Primitive<IResponse<IAccountingLateArrival.IList>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/late-arrivals";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: list.Query) => string;
}
export declare function $export(connection: IConnection, query: $export.Query): Promise<void>;
export declare namespace $export {
    type Query = Resolved<IAccountingLateArrival.IQuery>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/late-arrivals/export";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: $export.Query) => string;
}
