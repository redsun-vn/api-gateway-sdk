import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../../libs/shared/src/types/common.type";
import type { IAccountingBankStatement } from "../../../../../../../libs/shared/src/types/financial-service/accounting/accounting-bank-statement.type";
import type { IAccounting } from "../../../../../../../libs/shared/src/types/financial-service/accounting/accounting-common.type";
export declare function createVoucher(connection: IConnection, id: string, lineId: string, query: createVoucher.Query, data: createVoucher.Input): Promise<createVoucher.Output>;
export declare namespace createVoucher {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Input = Resolved<IAccountingBankStatement.ICreateVoucher>;
    type Output = Primitive<IResponse<IAccountingBankStatement.IVoucherMade>>;
    const METADATA: {
        readonly method: "POST";
        readonly path: "/shop/accounting/bank-statements/:id/lines/:lineId/draft-vouchers";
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
    const path: (id: string, lineId: string, query: createVoucher.Query) => string;
}
