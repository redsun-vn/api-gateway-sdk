import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../libs/shared/src/types/common.type";
import type { IAccountingHouseholdBusiness } from "../../../../../../libs/shared/src/types/financial-service/accounting/accounting-household-business.type";
export declare function items(connection: IConnection, query: items.Query): Promise<items.Output>;
export declare namespace items {
    type Query = Resolved<IAccountingHouseholdBusiness.IItemQuery>;
    type Output = Primitive<IResponse<IAccountingHouseholdBusiness.IItemList>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/household-business-settings/uncategorized-items";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: items.Query) => string;
}
