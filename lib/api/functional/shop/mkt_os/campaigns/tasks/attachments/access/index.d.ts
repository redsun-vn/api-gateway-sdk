import type { IConnection, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../../../libs/shared/src/types/common.type";
import type { IMktOsCampaign } from "../../../../../../../../libs/shared/src/types/crm-service/imkt-os-campaign";
export declare function openAttachment(connection: IConnection, id: number, taskId: number, attachmentId: string): Promise<openAttachment.Output>;
export declare namespace openAttachment {
    type Output = Primitive<IResponse<IMktOsCampaign.IAttachmentAccess>>;
    const METADATA: {
        readonly method: "POST";
        readonly path: "/shop/mkt-os/campaigns/:id/tasks/:taskId/attachments/:attachmentId/access";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 201;
    };
    const path: (id: number, taskId: number, attachmentId: string) => string;
}
