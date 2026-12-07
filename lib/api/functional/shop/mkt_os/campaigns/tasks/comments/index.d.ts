import type { IConnection, Primitive, Resolved } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../../libs/shared/src/types/common.type";
import type { IMktOsCampaign } from "../../../../../../../libs/shared/src/types/crm-service/imkt-os-campaign";
export declare function listComments(connection: IConnection, id: number, taskId: number): Promise<listComments.Output>;
export declare namespace listComments {
    type Output = Primitive<IResponse<IMktOsCampaign.ICommentList>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/mkt-os/campaigns/:id/tasks/:taskId/comments";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (id: number, taskId: number) => string;
}
export declare function createComment(connection: IConnection, id: number, taskId: number, body: createComment.Input): Promise<createComment.Output>;
export declare namespace createComment {
    type Input = Resolved<IMktOsCampaign.ICommentCreateRequest>;
    type Output = Primitive<IResponse<IMktOsCampaign.ICommentWriteResult>>;
    const METADATA: {
        readonly method: "POST";
        readonly path: "/shop/mkt-os/campaigns/:id/tasks/:taskId/comments";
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
    const path: (id: number, taskId: number) => string;
}
export declare function updateComment(connection: IConnection, id: number, taskId: number, commentId: number, body: updateComment.Input): Promise<updateComment.Output>;
export declare namespace updateComment {
    type Input = Resolved<IMktOsCampaign.ICommentWriteRequest>;
    type Output = Primitive<IResponse<IMktOsCampaign.ICommentWriteResult>>;
    const METADATA: {
        readonly method: "PATCH";
        readonly path: "/shop/mkt-os/campaigns/:id/tasks/:taskId/comments/:commentId";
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
    const path: (id: number, taskId: number, commentId: number) => string;
}
export declare function deleteComment(connection: IConnection, id: number, taskId: number, commentId: number): Promise<deleteComment.Output>;
export declare namespace deleteComment {
    type Output = Primitive<IResponse<IMktOsCampaign.ICommentDeleted>>;
    const METADATA: {
        readonly method: "DELETE";
        readonly path: "/shop/mkt-os/campaigns/:id/tasks/:taskId/comments/:commentId";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (id: number, taskId: number, commentId: number) => string;
}
