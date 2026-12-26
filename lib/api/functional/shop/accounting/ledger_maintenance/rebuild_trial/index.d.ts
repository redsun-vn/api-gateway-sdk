import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../libs/shared/src/types/common.type";
import type { IAccounting } from "../../../../../../libs/shared/src/types/financial-service/accounting/accounting-common.type";
import type { IAccountingSetup } from "../../../../../../libs/shared/src/types/financial-service/accounting/accounting-setup.type";
export declare function rebuildTrial(connection: IConnection, query: rebuildTrial.Query): Promise<rebuildTrial.Output>;
export declare namespace rebuildTrial {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Output = Primitive<IResponse<IAccountingSetup.IRebuilt>>;
    const METADATA: {
        readonly method: "POST";
        readonly path: "/shop/accounting/ledger-maintenance/rebuild-trial";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 201;
    };
    const path: (query: rebuildTrial.Query) => string;
}
