import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../libs/shared/src/types/common.type";
import type { IAccounting } from "../../../../../../libs/shared/src/types/financial-service/accounting/accounting-common.type";
import type { IAccountingHouseholdBusiness } from "../../../../../../libs/shared/src/types/financial-service/accounting/accounting-household-business.type";
export declare function assign(connection: IConnection, query: assign.Query, data: assign.Input): Promise<assign.Output>;
export declare namespace assign {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Input = Resolved<IAccountingHouseholdBusiness.IAssign>;
    type Output = Primitive<IResponse<IAccounting.IDone>>;
    const METADATA: {
        readonly method: "PUT";
        readonly path: "/shop/accounting/household-business-settings/item-industries";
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
    const path: (query: assign.Query) => string;
}
