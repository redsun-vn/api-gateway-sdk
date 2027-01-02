import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../libs/shared/src/types/common.type";
import type { IAccounting } from "../../../../../../libs/shared/src/types/financial-service/accounting/accounting-common.type";
import type { IAccountingFixedAsset } from "../../../../../../libs/shared/src/types/financial-service/accounting/accounting-fixed-asset.type";
export declare function createOpening(connection: IConnection, query: createOpening.Query, data: createOpening.Input): Promise<createOpening.Output>;
export declare namespace createOpening {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Input = Resolved<IAccountingFixedAsset.IOpeningCreate>;
    type Output = Primitive<IResponse<IAccountingFixedAsset.ISaved>>;
    const METADATA: {
        readonly method: "POST";
        readonly path: "/shop/accounting/fixed-assets/opening";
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
    const path: (query: createOpening.Query) => string;
}
