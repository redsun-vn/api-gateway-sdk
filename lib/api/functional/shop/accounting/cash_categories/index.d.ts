import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../libs/shared/src/types/common.type";
import type { IAccountingCashCategory } from "../../../../../libs/shared/src/types/financial-service/accounting/accounting-cash-category.type";
export * as active from "./active";
export * as $delete from "./$delete";
export declare function list(connection: IConnection, query: list.Query): Promise<list.Output>;
export declare namespace list {
    type Query = Resolved<IAccountingCashCategory.IQuery>;
    type Output = Primitive<IResponse<IAccountingCashCategory.IList>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/cash-categories";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: list.Query) => string;
}
export declare function options(connection: IConnection, query: options.Query): Promise<options.Output>;
export declare namespace options {
    type Query = Resolved<IAccountingCashCategory.IOptionQuery>;
    type Output = Primitive<IResponse<Array<IAccountingCashCategory.IOption>>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/cash-categories/options";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: options.Query) => string;
}
export declare function detail(connection: IConnection, id: string): Promise<detail.Output>;
export declare namespace detail {
    type Output = Primitive<IResponse<IAccountingCashCategory.IRow>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/cash-categories/:id";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (id: string) => string;
}
