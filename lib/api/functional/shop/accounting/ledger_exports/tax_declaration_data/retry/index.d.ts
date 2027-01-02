import type { IConnection, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../../libs/shared/src/types/common.type";
import type { IAccountingLedgerExport } from "../../../../../../../libs/shared/src/types/financial-service/accounting/accounting-ledger-export.type";
export declare function retryTax(connection: IConnection, id: string): Promise<retryTax.Output>;
export declare namespace retryTax {
    type Output = Primitive<IResponse<IAccountingLedgerExport.IRun>>;
    const METADATA: {
        readonly method: "POST";
        readonly path: "/shop/accounting/ledger-exports/tax-declaration-data/:id/retry";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 201;
    };
    const path: (id: string) => string;
}
