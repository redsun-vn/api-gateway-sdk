import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { Type } from "typia/lib/tags/Type";
import type { IResponse, IResponsePagination } from "../../../../libs/shared/src/types/common.type";
import type { IPointAdjustmentRequest } from "../../../../libs/shared/src/types/loyalty-service/ipoint-adjustment-request";
export declare function findAll(connection: IConnection, query: findAll.Query): Promise<findAll.Output>;
export declare namespace findAll {
    type Query = Resolved<IPointAdjustmentRequest.IFindAllQuery>;
    type Output = Primitive<IResponse<IResponsePagination<IPointAdjustmentRequest.IResponse>>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/point-adjustment-requests";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: findAll.Query) => string;
}
export declare function approve(connection: IConnection, id: number & Type<"uint64">): Promise<approve.Output>;
export declare namespace approve {
    type Output = Primitive<IResponse<IPointAdjustmentRequest.IResponse>>;
    const METADATA: {
        readonly method: "POST";
        readonly path: "/shop/point-adjustment-requests/:id/approve";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 201;
    };
    const path: (id: number & Type<"uint64">) => string;
}
export declare function reject(connection: IConnection, id: number & Type<"uint64">, data: reject.Input): Promise<reject.Output>;
export declare namespace reject {
    type Input = Resolved<IPointAdjustmentRequest.IReject>;
    type Output = Primitive<IResponse<IPointAdjustmentRequest.IResponse>>;
    const METADATA: {
        readonly method: "POST";
        readonly path: "/shop/point-adjustment-requests/:id/reject";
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
    const path: (id: number & Type<"uint64">) => string;
}
