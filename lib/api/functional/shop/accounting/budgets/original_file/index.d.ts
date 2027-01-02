import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../libs/shared/src/types/common.type";
import type { IAccountingBudget } from "../../../../../../libs/shared/src/types/financial-service/accounting/accounting-budget.type";
import type { IAccounting } from "../../../../../../libs/shared/src/types/financial-service/accounting/accounting-common.type";
export declare function originalFile(connection: IConnection, id: string, query: originalFile.Query): Promise<originalFile.Output>;
export declare namespace originalFile {
    type Query = Resolved<IAccountingBudget.IOriginalFileQuery>;
    type Output = Primitive<IResponse<IAccounting.IAttachmentLink>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/budgets/:id/original-file";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (id: string, query: originalFile.Query) => string;
}
