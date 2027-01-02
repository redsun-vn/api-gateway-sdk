import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../libs/shared/src/types/common.type";
import type { IAccounting } from "../../../../../../libs/shared/src/types/financial-service/accounting/accounting-common.type";
import type { IAccountingHouseholdBusiness } from "../../../../../../libs/shared/src/types/financial-service/accounting/accounting-household-business.type";
export declare function confirmRevenue(connection: IConnection, query: confirmRevenue.Query, data: confirmRevenue.Input): Promise<confirmRevenue.Output>;
export declare namespace confirmRevenue {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Input = Resolved<IAccountingHouseholdBusiness.IConfirmRevenue>;
    type Output = Primitive<IResponse<IAccounting.IDone>>;
    const METADATA: {
        readonly method: "PUT";
        readonly path: "/shop/accounting/household-business-settings/earlier-revenue";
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
    const path: (query: confirmRevenue.Query) => string;
}
