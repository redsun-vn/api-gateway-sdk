import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../../libs/shared/src/types/common.type";
import type { IAccounting } from "../../../../../../../libs/shared/src/types/financial-service/accounting/accounting-common.type";
import type { IAccountingStatementNote } from "../../../../../../../libs/shared/src/types/financial-service/accounting/accounting-statement-note.type";
import type { IAccountingStatementSet } from "../../../../../../../libs/shared/src/types/financial-service/accounting/accounting-statement-set.type";
export declare function copyPriorYearNotes(connection: IConnection, id: string, query: copyPriorYearNotes.Query, data: copyPriorYearNotes.Input): Promise<copyPriorYearNotes.Output>;
export declare namespace copyPriorYearNotes {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Input = Resolved<IAccountingStatementSet.ISeen>;
    type Output = Primitive<IResponse<IAccountingStatementNote.ICopied>>;
    const METADATA: {
        readonly method: "PUT";
        readonly path: "/shop/accounting/financial-statements/:id/notes/copy-prior-year";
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
    const path: (id: string, query: copyPriorYearNotes.Query) => string;
}
