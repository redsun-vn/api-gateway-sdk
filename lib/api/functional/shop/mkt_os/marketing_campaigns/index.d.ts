import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../libs/shared/src/types/common.type";
import type { IMktOsCampaign } from "../../../../../libs/shared/src/types/crm-service/imkt-os-campaign";
export * as results from "./results";
export * as detected_codes from "./detected_codes";
export declare function list(connection: IConnection, query: list.Query): Promise<list.Output>;
export declare namespace list {
    type Query = Resolved<IMktOsCampaign.IListQuery>;
    type Output = Primitive<IResponse<IMktOsCampaign.IListResponse>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/mkt-os/marketing-campaigns";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: list.Query) => string;
}
export declare function detail(connection: IConnection, id: number): Promise<detail.Output>;
export declare namespace detail {
    type Output = Primitive<IResponse<IMktOsCampaign.ICampaign>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/mkt-os/marketing-campaigns/:id";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (id: number) => string;
}
export declare function update(connection: IConnection, id: number, body: update.Input): Promise<update.Output>;
export declare namespace update {
    type Input = Resolved<IMktOsCampaign.IUpdateRequest>;
    type Output = Primitive<IResponse<IMktOsCampaign.ICampaign>>;
    const METADATA: {
        readonly method: "PATCH";
        readonly path: "/shop/mkt-os/marketing-campaigns/:id";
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
    const path: (id: number) => string;
}
export declare function pause(connection: IConnection, id: number): Promise<pause.Output>;
export declare namespace pause {
    type Output = Primitive<IResponse<IMktOsCampaign.ILifecycleResponse>>;
    const METADATA: {
        readonly method: "POST";
        readonly path: "/shop/mkt-os/marketing-campaigns/:id/pause";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 201;
    };
    const path: (id: number) => string;
}
export declare function resume(connection: IConnection, id: number): Promise<resume.Output>;
export declare namespace resume {
    type Output = Primitive<IResponse<IMktOsCampaign.ILifecycleResponse>>;
    const METADATA: {
        readonly method: "POST";
        readonly path: "/shop/mkt-os/marketing-campaigns/:id/resume";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 201;
    };
    const path: (id: number) => string;
}
export declare function stop(connection: IConnection, id: number): Promise<stop.Output>;
export declare namespace stop {
    type Output = Primitive<IResponse<IMktOsCampaign.ILifecycleResponse>>;
    const METADATA: {
        readonly method: "POST";
        readonly path: "/shop/mkt-os/marketing-campaigns/:id/stop";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 201;
    };
    const path: (id: number) => string;
}
