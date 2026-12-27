import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../libs/shared/src/types/common.type";
import type { IAccountingCashVoucher } from "../../../../../libs/shared/src/types/financial-service/accounting/accounting-cash-voucher.type";
import type { IAccounting } from "../../../../../libs/shared/src/types/financial-service/accounting/accounting-common.type";
export declare function confirmCashMany(connection: IConnection, query: confirmCashMany.Query, data: confirmCashMany.Input): Promise<confirmCashMany.Output>;
export declare namespace confirmCashMany {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Input = Resolved<IAccountingCashVoucher.IConfirmMany>;
    type Output = Primitive<IResponse<IAccountingCashVoucher.IConfirmed>>;
    const METADATA: {
        readonly method: "PUT";
        readonly path: "/shop/payment-cards/confirm-cash";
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
    const path: (query: confirmCashMany.Query) => string;
}
export declare function confirmCash(connection: IConnection, id: string, query: confirmCash.Query, data: confirmCash.Input): Promise<confirmCash.Output>;
export declare namespace confirmCash {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Input = Resolved<IAccountingCashVoucher.IConfirm>;
    type Output = Primitive<IResponse<IAccountingCashVoucher.ISaved>>;
    const METADATA: {
        readonly method: "PUT";
        readonly path: "/shop/payment-cards/:id/confirm-cash";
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
    const path: (id: string, query: confirmCash.Query) => string;
}
