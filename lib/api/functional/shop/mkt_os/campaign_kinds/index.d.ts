import type { IConnection, Primitive, Resolved } from "@nestia/fetcher";
import type { IResponse } from "../../../../../libs/shared/src/types/common.type";
import type { IMktOsCampaign } from "../../../../../libs/shared/src/types/crm-service/imkt-os-campaign";
export * as order from "./order";
export declare function list(connection: IConnection): Promise<list.Output>;
export declare namespace list {
    type Output = Primitive<IResponse<Array<IMktOsCampaign.IKind>>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/mkt-os/campaign-kinds";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: () => string;
}
export declare function add(connection: IConnection, body: add.Input): Promise<add.Output>;
export declare namespace add {
    type Input = Resolved<IMktOsCampaign.IKindAddRequest>;
    type Output = Primitive<IResponse<Array<IMktOsCampaign.IKind>>>;
    const METADATA: {
        readonly method: "POST";
        readonly path: "/shop/mkt-os/campaign-kinds";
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
    const path: () => string;
}
export declare function patch(connection: IConnection, code: string, body: patch.Input): Promise<patch.Output>;
export declare namespace patch {
    type Input = Resolved<IMktOsCampaign.IKindPatchRequest>;
    type Output = Primitive<IResponse<Array<IMktOsCampaign.IKind>>>;
    const METADATA: {
        readonly method: "PATCH";
        readonly path: "/shop/mkt-os/campaign-kinds/:code";
        readonly request: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (code: string) => string;
}
export declare function $delete(connection: IConnection, code: string): Promise<$delete.Output>;
export declare namespace $delete {
    type Output = Primitive<IResponse<Array<IMktOsCampaign.IKind>>>;
    const METADATA: {
        readonly method: "DELETE";
        readonly path: "/shop/mkt-os/campaign-kinds/:code";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (code: string) => string;
}
