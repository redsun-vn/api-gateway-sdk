import type { IConnection, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../libs/shared/src/types/common.type";
import type { ICrmAiAssist } from "../../../../../../libs/shared/src/types/crm-service/iai-assist";
export declare function requestTaskReplyDraft(connection: IConnection, taskId: number): Promise<requestTaskReplyDraft.Output>;
export declare namespace requestTaskReplyDraft {
    type Output = Primitive<IResponse<ICrmAiAssist.IEmailReplyDraftResponse>>;
    const METADATA: {
        readonly method: "POST";
        readonly path: "/shop/crm/tasks/:taskId/ai-reply-draft";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 201;
    };
    const path: (taskId: number) => string;
}
export declare function getTaskReplyDraft(connection: IConnection, taskId: number): Promise<getTaskReplyDraft.Output>;
export declare namespace getTaskReplyDraft {
    type Output = Primitive<IResponse<ICrmAiAssist.IEmailReplyDraftResponse>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/crm/tasks/:taskId/ai-reply-draft";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (taskId: number) => string;
}
