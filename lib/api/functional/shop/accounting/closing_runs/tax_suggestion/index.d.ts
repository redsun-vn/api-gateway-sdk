import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../libs/shared/src/types/common.type";
import type { IAccountingClosingEntry } from "../../../../../../libs/shared/src/types/financial-service/accounting/accounting-closing-entry.type";
export declare function taxSuggestion(connection: IConnection, query: taxSuggestion.Query): Promise<taxSuggestion.Output>;
export declare namespace taxSuggestion {
    type Query = Resolved<IAccountingClosingEntry.ITaxSuggestionQuery>;
    type Output = Primitive<IResponse<IAccountingClosingEntry.ITaxSuggestion>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/closing-runs/tax-suggestion";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: taxSuggestion.Query) => string;
}
