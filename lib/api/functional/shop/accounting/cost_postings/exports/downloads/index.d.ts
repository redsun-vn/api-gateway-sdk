import type { IConnection, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../../libs/shared/src/types/common.type";
import type { IAccountingCostExport } from "../../../../../../../libs/shared/src/types/financial-service/accounting/accounting-cost-export.type";
export declare function findDownloads(connection: IConnection, id: string): Promise<findDownloads.Output>;
export declare namespace findDownloads {
    type Output = Primitive<IResponse<IAccountingCostExport.ILog>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/cost-postings/exports/:id/downloads";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (id: string) => string;
}
