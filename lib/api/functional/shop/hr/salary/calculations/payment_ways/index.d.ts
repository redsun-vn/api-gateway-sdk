import type { IConnection, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../../libs/shared/src/types/common.type";
import type { ISalaryPaymentWay } from "../../../../../../../libs/shared/src/types/hr/salary/salary-payment-way";
export declare function findPaymentWays(connection: IConnection, id: string): Promise<findPaymentWays.Output>;
export declare namespace findPaymentWays {
    type Output = Primitive<IResponse<ISalaryPaymentWay.IResponse>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/hr/salary/calculations/:id/payment-ways";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (id: string) => string;
}
