import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../libs/shared/src/types/common.type";
import type { IAccounting } from "../../../../../../libs/shared/src/types/financial-service/accounting/accounting-common.type";
import type { IAccountingFixedAsset } from "../../../../../../libs/shared/src/types/financial-service/accounting/accounting-fixed-asset.type";
export declare function confirm(connection: IConnection, id: string, query: confirm.Query, data: confirm.Input): Promise<confirm.Output>;
export declare namespace confirm {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Input = Resolved<IAccountingFixedAsset.IUpdate>;
    type Output = Primitive<IResponse<IAccountingFixedAsset.ISaved>>;
    const METADATA: {
        readonly method: "PUT";
        readonly path: "/shop/accounting/fixed-assets/:id/confirm-acquisition";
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
    const path: (id: string, query: confirm.Query) => string;
}
