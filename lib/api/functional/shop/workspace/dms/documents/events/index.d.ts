import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../../libs/shared/src/types/common.type";
import type { IDmsCommon } from "../../../../../../../libs/shared/src/types/workspace-service/idms-common";
import type { IDmsDocument } from "../../../../../../../libs/shared/src/types/workspace-service/idms-document";
export declare function documentEvents(connection: IConnection, id: IDmsCommon.Id, query: documentEvents.Query): Promise<documentEvents.Output>;
export declare namespace documentEvents {
    type Query = Resolved<IDmsDocument.IEventQuery>;
    type Output = Primitive<IResponse<IDmsDocument.IEventPage>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/workspace/dms/documents/:id/events";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (id: IDmsCommon.Id, query: documentEvents.Query) => string;
}
