import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../libs/shared/src/types/common.type";
import type { IAccounting } from "../../../../../../libs/shared/src/types/financial-service/accounting/accounting-common.type";
export declare function open(connection: IConnection, id: string, fileId: string, query: open.Query): Promise<open.Output>;
export declare namespace open {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Output = Primitive<IResponse<IAccounting.IAttachmentLink>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/sales-invoices/:id/attachments/:fileId";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (id: string, fileId: string, query: open.Query) => string;
}
export declare function add(connection: IConnection, id: string, query: add.Query, data: add.Input): Promise<add.Output>;
export declare namespace add {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Input = Resolved<IAccounting.IAttachmentCreate>;
    type Output = Primitive<IResponse<IAccounting.ICreated>>;
    const METADATA: {
        readonly method: "POST";
        readonly path: "/shop/accounting/sales-invoices/:id/attachments";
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
    const path: (id: string, query: add.Query) => string;
}
export declare function remove(connection: IConnection, id: string, fileId: string, query: remove.Query): Promise<remove.Output>;
export declare namespace remove {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Output = Primitive<IResponse<IAccounting.IDone>>;
    const METADATA: {
        readonly method: "DELETE";
        readonly path: "/shop/accounting/sales-invoices/:id/attachments/:fileId";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (id: string, fileId: string, query: remove.Query) => string;
}
