import type { IConnection, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../libs/shared/src/types/common.type";
import type { IAccountingStockPosting } from "../../../../../../libs/shared/src/types/financial-service/accounting/accounting-stock-posting.type";
export declare function cards(connection: IConnection, id: string): Promise<cards.Output>;
export declare namespace cards {
    type Output = Primitive<IResponse<IAccountingStockPosting.ICards>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/inventory/stock-destroys/:id/prepaid-cards";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (id: string) => string;
}
