import type { IConnection, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../../libs/shared/src/types/common.type";
import type { IAccountingLedgerExport } from "../../../../../../../libs/shared/src/types/financial-service/accounting/accounting-ledger-export.type";
export declare function downloadTax(connection: IConnection, id: string): Promise<downloadTax.Output>;
export declare namespace downloadTax {
    type Output = Primitive<IResponse<IAccountingLedgerExport.IFileLink>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/ledger-exports/tax-declaration-data/:id/download";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (id: string) => string;
}
