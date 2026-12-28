import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../libs/shared/src/types/common.type";
import type { IAccountingDebtAging } from "../../../../../libs/shared/src/types/financial-service/accounting/accounting-debt-aging.type";
export declare function find(connection: IConnection, query: find.Query): Promise<find.Output>;
export declare namespace find {
    type Query = Resolved<IAccountingDebtAging.IQuery>;
    type Output = Primitive<IResponse<IAccountingDebtAging.IReport>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/debt-aging";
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
    type Query = Resolved<IAccountingDebtAging.IQuery>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/debt-aging/export";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: $export.Query) => string;
}
export declare function items(connection: IConnection, query: items.Query): Promise<items.Output>;
export declare namespace items {
    type Query = Resolved<IAccountingDebtAging.IItemQuery>;
    type Output = Primitive<IResponse<IAccountingDebtAging.IItems>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/debt-aging/items";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: items.Query) => string;
}
