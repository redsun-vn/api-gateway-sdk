import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../libs/shared/src/types/common.type";
import type { IStockDestroy } from "../../../../../../libs/shared/src/types/inventory-service/istock-destroy.type";
import type { IWarehouseDocument } from "../../../../../../libs/shared/src/types/inventory-service/iwarehouse-document.type";
export declare function takeBack(connection: IConnection, id: string, data: takeBack.Input): Promise<takeBack.Output>;
export declare namespace takeBack {
    type Input = Resolved<IWarehouseDocument.IReason>;
    type Output = Primitive<IResponse<IStockDestroy.IDetail>>;
    const METADATA: {
        readonly method: "PUT";
        readonly path: "/shop/inventory/stock-destroys/:id/return";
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
    const path: (id: string) => string;
}
