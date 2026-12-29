import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IStocktake } from "../../../../../../libs/shared/src/types/inventory-service/istocktake.type";
import type { IResponse } from "../../../../../../libs/shared/src/types/common.type";
export declare function countByBarcode(connection: IConnection, id: string, data: countByBarcode.Input): Promise<countByBarcode.Output>;
export declare namespace countByBarcode {
    type Input = Resolved<IStocktake.ICountByBarcode>;
    type Output = Primitive<IResponse<IStocktake.ICounted>>;
    const METADATA: {
        readonly method: "PUT";
        readonly path: "/shop/inventory/stocktakes/:id/count-by-barcode";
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
