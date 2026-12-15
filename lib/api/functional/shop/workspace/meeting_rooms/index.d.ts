import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../libs/shared/src/types/common.type";
import type { IDmsCommon } from "../../../../../libs/shared/src/types/workspace-service/idms-common";
import type { IMeeting } from "../../../../../libs/shared/src/types/workspace-service/imeeting";
export declare function list(connection: IConnection, query: list.Query): Promise<list.Output>;
export declare namespace list {
    type Query = Resolved<IMeeting.IRoomListQuery>;
    type Output = Primitive<IResponse<Array<IMeeting.IRoom>>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/workspace/meeting-rooms";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: list.Query) => string;
}
export declare function available(connection: IConnection, query: available.Query): Promise<available.Output>;
export declare namespace available {
    type Query = Resolved<IMeeting.IAvailableQuery>;
    type Output = Primitive<IResponse<Array<IMeeting.IRoom>>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/workspace/meeting-rooms/available";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: available.Query) => string;
}
export declare function create(connection: IConnection, body: create.Input): Promise<create.Output>;
export declare namespace create {
    type Input = Resolved<IMeeting.ICreateRoom>;
    type Output = Primitive<IResponse<IMeeting.IRoom>>;
    const METADATA: {
        readonly method: "POST";
        readonly path: "/shop/workspace/meeting-rooms";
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
export declare function update(connection: IConnection, id: IDmsCommon.Id, body: update.Input): Promise<update.Output>;
export declare namespace update {
    type Input = Resolved<IMeeting.IUpdateRoom>;
    type Output = Primitive<IResponse<IMeeting.IRoom>>;
    const METADATA: {
        readonly method: "PATCH";
        readonly path: "/shop/workspace/meeting-rooms/:id";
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
    const path: (id: IDmsCommon.Id) => string;
}
export declare function archive(connection: IConnection, id: IDmsCommon.Id): Promise<archive.Output>;
export declare namespace archive {
    type Output = Primitive<IResponse<IMeeting.IRoom>>;
    const METADATA: {
        readonly method: "DELETE";
        readonly path: "/shop/workspace/meeting-rooms/:id";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (id: IDmsCommon.Id) => string;
}
