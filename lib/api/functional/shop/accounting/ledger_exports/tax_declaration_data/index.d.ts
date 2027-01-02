import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../libs/shared/src/types/common.type";
import type { IAccounting } from "../../../../../../libs/shared/src/types/financial-service/accounting/accounting-common.type";
import type { IAccountingLedgerExport } from "../../../../../../libs/shared/src/types/financial-service/accounting/accounting-ledger-export.type";
export * as download from "./download";
export * as retry from "./retry";
export declare function createTax(connection: IConnection, query: createTax.Query, data: createTax.Input): Promise<createTax.Output>;
export declare namespace createTax {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Input = Resolved<IAccountingLedgerExport.ICreateTax>;
    type Output = Primitive<IResponse<IAccountingLedgerExport.IRun>>;
    const METADATA: {
        readonly method: "POST";
        readonly path: "/shop/accounting/ledger-exports/tax-declaration-data";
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
    const path: (query: createTax.Query) => string;
}
