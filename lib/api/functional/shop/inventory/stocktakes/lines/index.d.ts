import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IStocktake } from "../../../../../../libs/shared/src/types/inventory-service/istocktake.type";
import type { IResponse } from "../../../../../../libs/shared/src/types/common.type";
export declare function saveLines(connection: IConnection, id: string, data: saveLines.Input): Promise<saveLines.Output>;
export declare namespace saveLines {
    type Input = Resolved<IStocktake.ISaveLines>;
    type Output = Primitive<IResponse<IStocktake.ICounted>>;
    const METADATA: {
        readonly method: "PUT";
        readonly path: "/shop/inventory/stocktakes/:id/lines";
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
export declare function deleteLine(connection: IConnection, id: string, line_id: string): Promise<deleteLine.Output>;
export declare namespace deleteLine {
    type Output = Primitive<IResponse<IStocktake.ICounted>>;
    const METADATA: {
        readonly method: "DELETE";
        readonly path: "/shop/inventory/stocktakes/:id/lines/:lineId";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (id: string, line_id: string) => string;
}
