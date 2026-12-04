import type { IConnection, Primitive, Resolved } from "@nestia/fetcher";
import type { IResponse } from "../../../../../libs/shared/src/types/common.type";
import type { IApiKey } from "../../../../../libs/shared/src/types/iapi-key.type";
export declare function list(connection: IConnection): Promise<list.Output>;
export declare namespace list {
    type Output = Primitive<IResponse<Array<IApiKey.ILeadIngestListItem>>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/lead-connect/keys";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: () => string;
}
export declare function create(connection: IConnection, body: create.Input): Promise<create.Output>;
export declare namespace create {
    type Input = Resolved<IApiKey.ICreate>;
    type Output = Primitive<IResponse<IApiKey.IResponse>>;
    const METADATA: {
        readonly method: "POST";
        readonly path: "/shop/lead-connect/keys";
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
export declare function regenerate(connection: IConnection, id: string): Promise<regenerate.Output>;
export declare namespace regenerate {
    type Output = Primitive<IResponse<IApiKey.IResponse>>;
    const METADATA: {
        readonly method: "POST";
        readonly path: "/shop/lead-connect/keys/:id/regenerate";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 201;
    };
    const path: (id: string) => string;
}
export declare function revoke(connection: IConnection, id: string): Promise<revoke.Output>;
export declare namespace revoke {
    type Output = Primitive<IResponse<Omit<IApiKey.IResponse, "apiKey">>>;
    const METADATA: {
        readonly method: "POST";
        readonly path: "/shop/lead-connect/keys/:id/revoke";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 201;
    };
    const path: (id: string) => string;
}
