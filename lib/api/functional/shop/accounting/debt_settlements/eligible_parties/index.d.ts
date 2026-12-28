import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../libs/shared/src/types/common.type";
import type { IAccountingDebtSettlement } from "../../../../../../libs/shared/src/types/financial-service/accounting/accounting-debt-settlement.type";
export declare function parties(connection: IConnection, query: parties.Query): Promise<parties.Output>;
export declare namespace parties {
    type Query = Resolved<IAccountingDebtSettlement.IPartnerQuery>;
    type Output = Primitive<IResponse<IAccountingDebtSettlement.IPartners>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/debt-settlements/eligible-parties";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: parties.Query) => string;
}
export declare function items(connection: IConnection, query: items.Query): Promise<items.Output>;
export declare namespace items {
    type Query = Resolved<IAccountingDebtSettlement.IItemQuery>;
    type Output = Primitive<IResponse<IAccountingDebtSettlement.IItems>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/debt-settlements/eligible-parties/items";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: items.Query) => string;
}
