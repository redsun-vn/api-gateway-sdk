import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../libs/shared/src/types/common.type";
import type { IAccounting } from "../../../../../../libs/shared/src/types/financial-service/accounting/accounting-common.type";
export declare function attachment(connection: IConnection, id: string, fileId: string, query: attachment.Query): Promise<attachment.Output>;
export declare namespace attachment {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Output = Primitive<IResponse<IAccounting.IAttachmentLink>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/reclassification-vouchers/:id/attachments/:fileId";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (id: string, fileId: string, query: attachment.Query) => string;
}
export declare function addAttachment(connection: IConnection, id: string, query: addAttachment.Query, data: addAttachment.Input): Promise<addAttachment.Output>;
export declare namespace addAttachment {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Input = Resolved<IAccounting.IAttachmentCreate>;
    type Output = Primitive<IResponse<IAccounting.ICreated>>;
    const METADATA: {
        readonly method: "POST";
        readonly path: "/shop/accounting/reclassification-vouchers/:id/attachments";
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
    const path: (id: string, query: addAttachment.Query) => string;
}
export declare function removeAttachment(connection: IConnection, id: string, fileId: string, query: removeAttachment.Query): Promise<removeAttachment.Output>;
export declare namespace removeAttachment {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Output = Primitive<IResponse<IAccounting.IDone>>;
    const METADATA: {
        readonly method: "DELETE";
        readonly path: "/shop/accounting/reclassification-vouchers/:id/attachments/:fileId";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (id: string, fileId: string, query: removeAttachment.Query) => string;
}
