import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../libs/shared/src/types/common.type";
import type { IAccounting } from "../../../../../../libs/shared/src/types/financial-service/accounting/accounting-common.type";
import type { IAccountingSetup } from "../../../../../../libs/shared/src/types/financial-service/accounting/accounting-setup.type";
export declare function enableTrial(connection: IConnection, query: enableTrial.Query): Promise<enableTrial.Output>;
export declare namespace enableTrial {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Output = Primitive<IResponse<IAccountingSetup.ISetup>>;
    const METADATA: {
        readonly method: "PUT";
        readonly path: "/shop/accounting/ledger-state/enable-trial";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: enableTrial.Query) => string;
}
