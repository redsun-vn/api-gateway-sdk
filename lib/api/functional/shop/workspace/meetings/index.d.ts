import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../libs/shared/src/types/common.type";
import type { IDmsCommon } from "../../../../../libs/shared/src/types/workspace-service/idms-common";
import type { IMeeting } from "../../../../../libs/shared/src/types/workspace-service/imeeting";
export declare function create(connection: IConnection, body: create.Input): Promise<create.Output>;
export declare namespace create {
    type Input = Resolved<IMeeting.ICreateMeeting>;
    type Output = Primitive<IResponse<IMeeting.IDetail>>;
    const METADATA: {
        readonly method: "POST";
        readonly path: "/shop/workspace/meetings";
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
export declare function conflicts(connection: IConnection, body: conflicts.Input): Promise<conflicts.Output>;
export declare namespace conflicts {
    type Input = Resolved<IMeeting.IConflictsBody>;
    type Output = Primitive<IResponse<IMeeting.IConflicts>>;
    const METADATA: {
        readonly method: "POST";
        readonly path: "/shop/workspace/meetings/conflicts";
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
export declare function get(connection: IConnection, id: IDmsCommon.Id): Promise<get.Output>;
export declare namespace get {
    type Output = Primitive<IResponse<IMeeting.IDetail>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/workspace/meetings/:id";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (id: IDmsCommon.Id) => string;
}
export declare function update(connection: IConnection, id: IDmsCommon.Id, body: update.Input): Promise<update.Output>;
export declare namespace update {
    type Input = Resolved<IMeeting.IUpdateMeeting>;
    type Output = Primitive<IResponse<IMeeting.IDetail>>;
    const METADATA: {
        readonly method: "PATCH";
        readonly path: "/shop/workspace/meetings/:id";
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
export declare function cancel(connection: IConnection, id: IDmsCommon.Id, body: cancel.Input): Promise<cancel.Output>;
export declare namespace cancel {
    type Input = Resolved<IMeeting.ICancelMeeting>;
    type Output = Primitive<IResponse<IMeeting.IDetail>>;
    const METADATA: {
        readonly method: "POST";
        readonly path: "/shop/workspace/meetings/:id/cancel";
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
    const path: (id: IDmsCommon.Id) => string;
}
export declare function rsvp(connection: IConnection, id: IDmsCommon.Id, body: rsvp.Input): Promise<rsvp.Output>;
export declare namespace rsvp {
    type Input = Resolved<IMeeting.IRsvpBody>;
    type Output = Primitive<IResponse<IMeeting.IDetail>>;
    const METADATA: {
        readonly method: "POST";
        readonly path: "/shop/workspace/meetings/:id/rsvp";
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
    const path: (id: IDmsCommon.Id) => string;
}
