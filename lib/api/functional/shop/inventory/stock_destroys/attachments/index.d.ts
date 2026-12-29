import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../libs/shared/src/types/common.type";
import type { IAccounting } from "../../../../../../libs/shared/src/types/financial-service/accounting/accounting-common.type";
import type { IStockDestroy } from "../../../../../../libs/shared/src/types/inventory-service/istock-destroy.type";
export declare function add(connection: IConnection, id: string, { kind }: add.Query, { file_id, file_name }: add.Input): Promise<add.Output>;
export declare namespace add {
    type Query = Resolved<IStockDestroy.IAttachmentQuery>;
    type Input = Resolved<IAccounting.IAttachmentCreate>;
    type Output = Primitive<IResponse<IStockDestroy.IDetail>>;
    const METADATA: {
        readonly method: "POST";
        readonly path: "/shop/inventory/stock-destroys/:id/attachments";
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
    const path: (id: string, { kind }: add.Query) => string;
}
export declare function open(connection: IConnection, id: string, fileId: string): Promise<open.Output>;
export declare namespace open {
    type Output = Primitive<IResponse<IAccounting.IAttachmentLink>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/inventory/stock-destroys/:id/attachments/:fileId";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (id: string, fileId: string) => string;
}
export declare function remove(connection: IConnection, id: string, fileId: string): Promise<remove.Output>;
export declare namespace remove {
    type Output = Primitive<IResponse<IStockDestroy.IDetail>>;
    const METADATA: {
        readonly method: "DELETE";
        readonly path: "/shop/inventory/stock-destroys/:id/attachments/:fileId";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (id: string, fileId: string) => string;
}
