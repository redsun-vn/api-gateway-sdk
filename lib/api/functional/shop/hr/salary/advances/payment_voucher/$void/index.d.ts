import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../../../libs/shared/src/types/common.type";
import type { IAccounting } from "../../../../../../../../libs/shared/src/types/financial-service/accounting/accounting-common.type";
import type { IAccountingPayrollPayment } from "../../../../../../../../libs/shared/src/types/financial-service/accounting/accounting-payroll-payment.type";
export declare function voidAdvance(connection: IConnection, id: string, query: voidAdvance.Query, { reason }: voidAdvance.Input): Promise<voidAdvance.Output>;
export declare namespace voidAdvance {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Input = Resolved<IAccounting.IReason>;
    type Output = Primitive<IResponse<IAccountingPayrollPayment.IVoided>>;
    const METADATA: {
        readonly method: "PUT";
        readonly path: "/shop/hr/salary/advances/:id/payment-voucher/void";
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
    const path: (id: string, query: voidAdvance.Query) => string;
}
