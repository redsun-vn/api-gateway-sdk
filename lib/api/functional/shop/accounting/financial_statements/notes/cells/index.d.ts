import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../../libs/shared/src/types/common.type";
import type { IAccountingFinancialStatement } from "../../../../../../../libs/shared/src/types/financial-service/accounting/accounting-financial-statement.type";
import type { IAccountingStatementNote } from "../../../../../../../libs/shared/src/types/financial-service/accounting/accounting-statement-note.type";
export declare function noteBreakdown(connection: IConnection, section: string, query: noteBreakdown.Query): Promise<noteBreakdown.Output>;
export declare namespace noteBreakdown {
    type Query = Resolved<IAccountingStatementNote.ICellQuery>;
    type Output = Primitive<IResponse<IAccountingFinancialStatement.IBreakdown>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/financial-statements/notes/:section/cells";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (section: string, query: noteBreakdown.Query) => string;
}
