import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../libs/shared/src/types/common.type";
import type { IAccounting } from "../../../../../../libs/shared/src/types/financial-service/accounting/accounting-common.type";
import type { IAccountingDebtLedger } from "../../../../../../libs/shared/src/types/financial-service/accounting/accounting-debt-ledger.type";
export declare function issueLetter(connection: IConnection, query: issueLetter.Query, data: issueLetter.Input): Promise<issueLetter.Output>;
export declare namespace issueLetter {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Input = Resolved<IAccountingDebtLedger.ILetterCreate>;
    type Output = Primitive<IResponse<IAccountingDebtLedger.ILetter>>;
    const METADATA: {
        readonly method: "POST";
        readonly path: "/shop/accounting/debt-ledgers/confirmation-letters";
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
    const path: (query: issueLetter.Query) => string;
}
