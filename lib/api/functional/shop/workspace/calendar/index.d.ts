import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../libs/shared/src/types/common.type";
import type { IMeeting } from "../../../../../libs/shared/src/types/workspace-service/imeeting";
export declare function mine(connection: IConnection, query: mine.Query): Promise<mine.Output>;
export declare namespace mine {
    type Query = Resolved<IMeeting.ICalendarMineQuery>;
    type Output = Primitive<IResponse<Array<IMeeting.IMyCalendarItem>>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/workspace/calendar/mine";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: mine.Query) => string;
}
export declare function rooms(connection: IConnection, query: rooms.Query): Promise<rooms.Output>;
export declare namespace rooms {
    type Query = Resolved<IMeeting.IRoomsDayQuery>;
    type Output = Primitive<IResponse<IMeeting.IRoomsDay>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/workspace/calendar/rooms";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: rooms.Query) => string;
}
