import type { IConnection, Primitive, Resolved } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../libs/shared/src/types/common.type";
import type { IStockAdjustment } from "../../../../../../libs/shared/src/types/inventory-service/istock-adjustment.type";
import type { IStockTransfer } from "../../../../../../libs/shared/src/types/inventory-service/istock-transfer.type";
export declare function discrepancies(connection: IConnection, id: string): Promise<discrepancies.Output>;
export declare namespace discrepancies {
    type Output = Primitive<IResponse<Array<IStockTransfer.IDiscrepancy>>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/inventory/stock-transfers/:id/discrepancies";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (id: string) => string;
}
export declare function createDiscrepancy(connection: IConnection, id: string, data: createDiscrepancy.Input): Promise<createDiscrepancy.Output>;
export declare namespace createDiscrepancy {
    type Input = Resolved<IStockAdjustment.ISaveDiscrepancy>;
    type Output = Primitive<IResponse<IStockAdjustment.IDetail>>;
    const METADATA: {
        readonly method: "POST";
        readonly path: "/shop/inventory/stock-transfers/:id/discrepancies";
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
    const path: (id: string) => string;
}
