import type { IConnection, Primitive, Resolved } from "@nestia/fetcher";
import type { IResponse } from "../../../../../libs/shared/src/types/common.type";
import type { IWarehouseDocument } from "../../../../../libs/shared/src/types/inventory-service/iwarehouse-document.type";
export declare function list(connection: IConnection): Promise<list.Output>;
export declare namespace list {
    type Output = Primitive<IResponse<Array<IWarehouseDocument.INumberRule>>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/inventory/document-number-rules";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: () => string;
}
export declare function history(connection: IConnection): Promise<history.Output>;
export declare namespace history {
    type Output = Primitive<IResponse<IWarehouseDocument.INumberHistory>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/inventory/document-number-rules/history";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: () => string;
}
export declare function preview(connection: IConnection, document_type: string, query: preview.Query): Promise<preview.Output>;
export declare namespace preview {
    type Query = Resolved<IWarehouseDocument.INumberPattern>;
    type Output = Primitive<IResponse<IWarehouseDocument.INumberPreview>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/inventory/document-number-rules/:documentType/preview";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (document_type: string, query: preview.Query) => string;
}
export declare function save(connection: IConnection, document_type: string, data: save.Input): Promise<save.Output>;
export declare namespace save {
    type Input = Resolved<IWarehouseDocument.INumberPattern>;
    type Output = Primitive<IResponse<IWarehouseDocument.INumberPattern>>;
    const METADATA: {
        readonly method: "PUT";
        readonly path: "/shop/inventory/document-number-rules/:documentType";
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
    const path: (document_type: string) => string;
}
export declare function remove(connection: IConnection, document_type: string, { branch_id }: remove.Query): Promise<remove.Output>;
export declare namespace remove {
    type Query = Resolved<IWarehouseDocument.INumberBranchQuery>;
    type Output = Primitive<IResponse<false | true>>;
    const METADATA: {
        readonly method: "DELETE";
        readonly path: "/shop/inventory/document-number-rules/:documentType";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (document_type: string, { branch_id }: remove.Query) => string;
}
