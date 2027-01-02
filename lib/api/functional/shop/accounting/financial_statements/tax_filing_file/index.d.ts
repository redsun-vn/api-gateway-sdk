import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../libs/shared/src/types/common.type";
import type { IAccountingStatementSet } from "../../../../../../libs/shared/src/types/financial-service/accounting/accounting-statement-set.type";
export declare function taxFilingFile(connection: IConnection, id: string, query: taxFilingFile.Query): Promise<taxFilingFile.Output>;
export declare namespace taxFilingFile {
    type Query = Resolved<IAccountingStatementSet.ITaxFileQuery>;
    type Output = Primitive<IResponse<IAccountingStatementSet.ITaxFilingFile>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/financial-statements/:id/tax-filing-file";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (id: string, query: taxFilingFile.Query) => string;
}
