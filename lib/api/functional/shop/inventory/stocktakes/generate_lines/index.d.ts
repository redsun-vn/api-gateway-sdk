import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IWarehouseDocument } from "../../../../../../libs/shared/src/types/inventory-service/iwarehouse-document.type";
import type { IResponse } from "../../../../../../libs/shared/src/types/common.type";
import type { IStocktake } from "../../../../../../libs/shared/src/types/inventory-service/istocktake.type";
export declare function generateLines(connection: IConnection, id: string, data: generateLines.Input): Promise<generateLines.Output>;
export declare namespace generateLines {
    type Input = Resolved<IWarehouseDocument.IVersion>;
    type Output = Primitive<IResponse<IStocktake.IDetail>>;
    const METADATA: {
        readonly method: "PUT";
        readonly path: "/shop/inventory/stocktakes/:id/generate-lines";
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
