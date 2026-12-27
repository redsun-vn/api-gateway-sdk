import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../libs/shared/src/types/common.type";
import type { IAccountingCashCategory } from "../../../../../../libs/shared/src/types/financial-service/accounting/accounting-cash-category.type";
export declare function setActive(connection: IConnection, data: setActive.Input): Promise<setActive.Output>;
export declare namespace setActive {
    type Input = Resolved<IAccountingCashCategory.ISetActive>;
    type Output = Primitive<IResponse<IAccountingCashCategory.IChanged>>;
    const METADATA: {
        readonly method: "PUT";
        readonly path: "/shop/accounting/cash-categories/active";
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
    const path: () => string;
}
