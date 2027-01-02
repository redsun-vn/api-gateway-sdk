import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../libs/shared/src/types/common.type";
import type { IOrder } from "../../../../libs/shared/src/types/order-service/iorder.type";
export declare function customerEdit(connection: IConnection, uuid: string, input: customerEdit.Input): Promise<customerEdit.Output>;
export declare namespace customerEdit {
    type Input = Resolved<IOrder.ICustomerEditOrder>;
    type Output = Primitive<IResponse<IOrder.IDetailOrderResponse>>;
    const METADATA: {
        readonly method: "PUT";
        readonly path: "/orders/:uuid/customer-edit";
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
    const path: (uuid: string) => string;
}
