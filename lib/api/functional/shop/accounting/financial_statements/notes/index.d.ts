import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../libs/shared/src/types/common.type";
import type { IAccounting } from "../../../../../../libs/shared/src/types/financial-service/accounting/accounting-common.type";
import type { IAccountingFinancialStatement } from "../../../../../../libs/shared/src/types/financial-service/accounting/accounting-financial-statement.type";
import type { IAccountingStatementNote } from "../../../../../../libs/shared/src/types/financial-service/accounting/accounting-statement-note.type";
export * as cells from "./cells";
export * as copy_prior_year from "./copy_prior_year";
export declare function notes(connection: IConnection, query: notes.Query): Promise<notes.Output>;
export declare namespace notes {
    type Query = Resolved<IAccountingFinancialStatement.IReportQuery>;
    type Output = Primitive<IResponse<IAccountingStatementNote.INotes>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/financial-statements/notes";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: notes.Query) => string;
}
export declare function saveNote(connection: IConnection, id: string, section: string, query: saveNote.Query, data: saveNote.Input): Promise<saveNote.Output>;
export declare namespace saveNote {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Input = Resolved<IAccountingStatementNote.ISave>;
    type Output = Primitive<IResponse<IAccountingStatementNote.ISaved>>;
    const METADATA: {
        readonly method: "PUT";
        readonly path: "/shop/accounting/financial-statements/:id/notes/:section";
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
    const path: (id: string, section: string, query: saveNote.Query) => string;
}
