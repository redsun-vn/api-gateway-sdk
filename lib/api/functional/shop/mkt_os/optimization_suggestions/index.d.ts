import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../libs/shared/src/types/common.type";
import type { IMktOsOptimization } from "../../../../../libs/shared/src/types/crm-service/imkt-os-optimization";
export * as edit_draft from "./edit_draft";
export declare function list(connection: IConnection, query: list.Query): Promise<list.Output>;
export declare namespace list {
    type Query = Resolved<IMktOsOptimization.IListQuery>;
    type Output = Primitive<IResponse<IMktOsOptimization.IList>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/mkt-os/optimization-suggestions";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: list.Query) => string;
}
export declare function apply(connection: IConnection, id: number): Promise<apply.Output>;
export declare namespace apply {
    type Output = Primitive<IResponse<IMktOsOptimization.IDecided>>;
    const METADATA: {
        readonly method: "POST";
        readonly path: "/shop/mkt-os/optimization-suggestions/:id/apply";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 201;
    };
    const path: (id: number) => string;
}
export declare function dismiss(connection: IConnection, id: number): Promise<dismiss.Output>;
export declare namespace dismiss {
    type Output = Primitive<IResponse<IMktOsOptimization.IDecided>>;
    const METADATA: {
        readonly method: "POST";
        readonly path: "/shop/mkt-os/optimization-suggestions/:id/dismiss";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 201;
    };
    const path: (id: number) => string;
}
