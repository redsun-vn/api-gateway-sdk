import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../libs/shared/src/types/common.type";
import type { IAccountingPeriod } from "../../../../../../libs/shared/src/types/financial-service/accounting/accounting-period.type";
export declare function reopenEntries(connection: IConnection, id: string, query: reopenEntries.Query): Promise<reopenEntries.Output>;
export declare namespace reopenEntries {
    type Query = Resolved<IAccountingPeriod.IReopenEntriesQuery>;
    type Output = Primitive<IResponse<IAccountingPeriod.IReopenEntries>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/periods/:id/reopen-entries";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (id: string, query: reopenEntries.Query) => string;
}
