import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../libs/shared/src/types/common.type";
import type { ITaskCollab } from "../../../../../../libs/shared/src/types/crm-service/itask-collab";
export * as access from "./access";
export declare function addAttachment(connection: IConnection, id: number, body: addAttachment.Input): Promise<addAttachment.Output>;
export declare namespace addAttachment {
    type Input = Resolved<ITaskCollab.IAttachmentRequest>;
    type Output = Primitive<IResponse<ITaskCollab.IAttachmentItem>>;
    const METADATA: {
        readonly method: "POST";
        readonly path: "/shop/finance/tasks/:id/attachments";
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
    const path: (id: number) => string;
}
export declare function deleteAttachment(connection: IConnection, id: number, attachmentId: string): Promise<deleteAttachment.Output>;
export declare namespace deleteAttachment {
    type Output = Primitive<IResponse<ITaskCollab.IAttachmentDeleted>>;
    const METADATA: {
        readonly method: "DELETE";
        readonly path: "/shop/finance/tasks/:id/attachments/:attachmentId";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (id: number, attachmentId: string) => string;
}
