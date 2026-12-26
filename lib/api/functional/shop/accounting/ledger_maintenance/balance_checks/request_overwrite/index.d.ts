import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../../libs/shared/src/types/common.type";
import type { IAccounting } from "../../../../../../../libs/shared/src/types/financial-service/accounting/accounting-common.type";
export declare function requestOverwrite(connection: IConnection, id: string, query: requestOverwrite.Query, data: requestOverwrite.Input): Promise<requestOverwrite.Output>;
export declare namespace requestOverwrite {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Input = Resolved<IAccounting.INote>;
    type Output = Primitive<IResponse<IAccounting.IApprovers>>;
    const METADATA: {
        readonly method: "PUT";
        readonly path: "/shop/accounting/ledger-maintenance/balance-checks/:id/request-overwrite";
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
    const path: (id: string, query: requestOverwrite.Query) => string;
}
