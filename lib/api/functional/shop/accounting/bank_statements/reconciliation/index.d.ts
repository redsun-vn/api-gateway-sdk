import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../libs/shared/src/types/common.type";
import type { IAccountingBankStatement } from "../../../../../../libs/shared/src/types/financial-service/accounting/accounting-bank-statement.type";
export declare function reconciliation(connection: IConnection, query: reconciliation.Query): Promise<reconciliation.Output>;
export declare namespace reconciliation {
    type Query = Resolved<IAccountingBankStatement.IReconciliationQuery>;
    type Output = Primitive<IResponse<IAccountingBankStatement.IReconciliation>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/bank-statements/reconciliation";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: reconciliation.Query) => string;
}
export declare function print(connection: IConnection, query: print.Query): Promise<print.Output>;
export declare namespace print {
    type Query = Resolved<IAccountingBankStatement.IReconciliationQuery>;
    type Output = Primitive<IResponse<IAccountingBankStatement.IPrint>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/bank-statements/reconciliation/print";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: print.Query) => string;
}
