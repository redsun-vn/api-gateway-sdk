import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../../libs/shared/src/types/common.type";
import type { IAccounting } from "../../../../../../../libs/shared/src/types/financial-service/accounting/accounting-common.type";
export declare function approveOfficial(connection: IConnection, id: string, query: approveOfficial.Query, data: approveOfficial.Input): Promise<approveOfficial.Output>;
export declare namespace approveOfficial {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Input = Resolved<IAccounting.INote>;
    type Output = Primitive<IResponse<IAccounting.IDone>>;
    const METADATA: {
        readonly method: "PUT";
        readonly path: "/shop/accounting/ledger-state/official-requests/:id/approve";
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
    const path: (id: string, query: approveOfficial.Query) => string;
}
