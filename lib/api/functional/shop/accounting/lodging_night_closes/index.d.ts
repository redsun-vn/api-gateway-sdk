import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../libs/shared/src/types/common.type";
import type { IAccounting } from "../../../../../libs/shared/src/types/financial-service/accounting/accounting-common.type";
import type { IAccountingNightClose } from "../../../../../libs/shared/src/types/financial-service/accounting/accounting-night-close.type";
export declare function list(connection: IConnection, query: list.Query): Promise<list.Output>;
export declare namespace list {
    type Query = Resolved<IAccountingNightClose.IQuery>;
    type Output = Primitive<IResponse<IAccountingNightClose.IList>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/lodging-night-closes";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: list.Query) => string;
}
export declare function detail(connection: IConnection, id: string, query: detail.Query): Promise<detail.Output>;
export declare namespace detail {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Output = Primitive<IResponse<IAccountingNightClose.IDetail>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/lodging-night-closes/:id";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (id: string, query: detail.Query) => string;
}
export declare function close(connection: IConnection, query: close.Query, data: close.Input): Promise<close.Output>;
export declare namespace close {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Input = Resolved<IAccountingNightClose.IClose>;
    type Output = Primitive<IResponse<IAccountingNightClose.IClosed>>;
    const METADATA: {
        readonly method: "POST";
        readonly path: "/shop/accounting/lodging-night-closes";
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
    const path: (query: close.Query) => string;
}
