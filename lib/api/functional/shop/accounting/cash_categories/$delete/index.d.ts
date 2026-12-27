import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../libs/shared/src/types/common.type";
import type { IAccountingCashCategory } from "../../../../../../libs/shared/src/types/financial-service/accounting/accounting-cash-category.type";
export declare function removeMany(connection: IConnection, data: removeMany.Input): Promise<removeMany.Output>;
export declare namespace removeMany {
    type Input = Resolved<IAccountingCashCategory.IIds>;
    type Output = Primitive<IResponse<IAccountingCashCategory.IRemoved>>;
    const METADATA: {
        readonly method: "POST";
        readonly path: "/shop/accounting/cash-categories/delete";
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
    const path: () => string;
}
