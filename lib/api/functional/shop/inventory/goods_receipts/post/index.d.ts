import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../libs/shared/src/types/common.type";
import type { IGoodsReceipt } from "../../../../../../libs/shared/src/types/inventory-service/igoods-receipt.type";
export declare function receive(connection: IConnection, id: string, data: receive.Input): Promise<receive.Output>;
export declare namespace receive {
    type Input = Resolved<IGoodsReceipt.IReceive>;
    type Output = Primitive<IResponse<IGoodsReceipt.IDetail>>;
    const METADATA: {
        readonly method: "PUT";
        readonly path: "/shop/inventory/goods-receipts/:id/post";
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
