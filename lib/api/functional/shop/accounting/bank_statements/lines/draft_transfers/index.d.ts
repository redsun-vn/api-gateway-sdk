import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../../libs/shared/src/types/common.type";
import type { IAccountingBankStatement } from "../../../../../../../libs/shared/src/types/financial-service/accounting/accounting-bank-statement.type";
import type { IAccounting } from "../../../../../../../libs/shared/src/types/financial-service/accounting/accounting-common.type";
export declare function createTransfer(connection: IConnection, id: string, lineId: string, query: createTransfer.Query, data: createTransfer.Input): Promise<createTransfer.Output>;
export declare namespace createTransfer {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Input = Resolved<IAccountingBankStatement.ICreateTransfer>;
    type Output = Primitive<IResponse<IAccountingBankStatement.ITransferMade>>;
    const METADATA: {
        readonly method: "POST";
        readonly path: "/shop/accounting/bank-statements/:id/lines/:lineId/draft-transfers";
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
    const path: (id: string, lineId: string, query: createTransfer.Query) => string;
}
