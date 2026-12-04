import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../libs/shared/src/types/common.type";
import type { IDmsDocument } from "../../../../../../libs/shared/src/types/workspace-service/idms-document";
export declare function shopEvents(connection: IConnection, query: shopEvents.Query): Promise<shopEvents.Output>;
export declare namespace shopEvents {
    type Query = Resolved<IDmsDocument.IEventQuery>;
    type Output = Primitive<IResponse<IDmsDocument.IEventPage>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/workspace/dms/events";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: shopEvents.Query) => string;
}
