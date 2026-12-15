import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../libs/shared/src/types/common.type";
import type { IDmsCommon } from "../../../../../libs/shared/src/types/workspace-service/idms-common";
import type { IMeeting } from "../../../../../libs/shared/src/types/workspace-service/imeeting";
export declare function mine(connection: IConnection, query: mine.Query): Promise<mine.Output>;
export declare namespace mine {
    type Query = Resolved<IMeeting.IMyActionItemsQuery>;
    type Output = Primitive<IResponse<IMeeting.IMyActionItems>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/workspace/meeting-action-items";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: mine.Query) => string;
}
export declare function createItem(connection: IConnection, body: createItem.Input): Promise<createItem.Output>;
export declare namespace createItem {
    type Input = Resolved<IMeeting.ICreateActionItem>;
    type Output = Primitive<IResponse<IMeeting.IActionItem>>;
    const METADATA: {
        readonly method: "POST";
        readonly path: "/shop/workspace/meeting-action-items";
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
export declare function updateItem(connection: IConnection, id: IDmsCommon.Id, body: updateItem.Input): Promise<updateItem.Output>;
export declare namespace updateItem {
    type Input = Resolved<IMeeting.IUpdateActionItem>;
    type Output = Primitive<IResponse<IMeeting.IActionItem>>;
    const METADATA: {
        readonly method: "PATCH";
        readonly path: "/shop/workspace/meeting-action-items/:id";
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
export declare function deleteItem(connection: IConnection, id: IDmsCommon.Id): Promise<deleteItem.Output>;
export declare namespace deleteItem {
    type Output = Primitive<IResponse<IMeeting.IDeleted>>;
    const METADATA: {
        readonly method: "DELETE";
        readonly path: "/shop/workspace/meeting-action-items/:id";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (id: IDmsCommon.Id) => string;
}
