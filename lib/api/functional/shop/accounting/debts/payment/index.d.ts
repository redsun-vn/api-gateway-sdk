import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../libs/shared/src/types/common.type";
import type { IDebt } from "../../../../../../libs/shared/src/types/financial-service/debt/idebt";
export declare function recordPayment(connection: IConnection, id: string, data: recordPayment.Input): Promise<recordPayment.Output>;
export declare namespace recordPayment {
    type Input = Resolved<IDebt.IRecordPayment>;
    type Output = Primitive<IResponse<IDebt.IResponse>>;
    const METADATA: {
        readonly method: "PUT";
        readonly path: "/shop/accounting/debts/:id/payment";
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
