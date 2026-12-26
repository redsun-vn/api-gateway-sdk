import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../libs/shared/src/types/common.type";
import type { IAccounting } from "../../../../../../libs/shared/src/types/financial-service/accounting/accounting-common.type";
import type { IAccountingSetup } from "../../../../../../libs/shared/src/types/financial-service/accounting/accounting-setup.type";
export * as approve from "./approve";
export * as reject from "./reject";
export * as withdraw from "./withdraw";
export declare function requestOfficial(connection: IConnection, query: requestOfficial.Query, data: requestOfficial.Input): Promise<requestOfficial.Output>;
export declare namespace requestOfficial {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Input = Resolved<IAccounting.INote>;
    type Output = Primitive<IResponse<IAccountingSetup.IOfficialRequested>>;
    const METADATA: {
        readonly method: "POST";
        readonly path: "/shop/accounting/ledger-state/official-requests";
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
    const path: (query: requestOfficial.Query) => string;
}
