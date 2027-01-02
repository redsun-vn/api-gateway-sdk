import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../libs/shared/src/types/common.type";
import type { IWarehouseDocument } from "../../../../../../libs/shared/src/types/inventory-service/iwarehouse-document.type";
export declare function internalUse(connection: IConnection, query: internalUse.Query): Promise<internalUse.Output>;
export declare namespace internalUse {
    type Query = Resolved<IWarehouseDocument.IInternalUseQuery>;
    type Output = Primitive<IResponse<IWarehouseDocument.IInternalUse>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/inventory/document-stocks/internal-use";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: internalUse.Query) => string;
}
