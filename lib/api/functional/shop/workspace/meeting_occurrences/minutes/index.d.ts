import type { IConnection, Primitive, Resolved } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../libs/shared/src/types/common.type";
import type { IDmsCommon } from "../../../../../../libs/shared/src/types/workspace-service/idms-common";
import type { IMeeting } from "../../../../../../libs/shared/src/types/workspace-service/imeeting";
export declare function getForOccurrence(connection: IConnection, occurrenceId: IDmsCommon.Id): Promise<getForOccurrence.Output>;
export declare namespace getForOccurrence {
    type Output = Primitive<IResponse<IMeeting.IMinutesResult>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/workspace/meeting-occurrences/:occurrenceId/minutes";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (occurrenceId: IDmsCommon.Id) => string;
}
export declare function save(connection: IConnection, occurrenceId: IDmsCommon.Id, body: save.Input): Promise<save.Output>;
export declare namespace save {
    type Input = Resolved<IMeeting.ISaveMinutes>;
    type Output = Primitive<IResponse<IMeeting.IMinutesResult>>;
    const METADATA: {
        readonly method: "PUT";
        readonly path: "/shop/workspace/meeting-occurrences/:occurrenceId/minutes";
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
    const path: (occurrenceId: IDmsCommon.Id) => string;
}
