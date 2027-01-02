import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../libs/shared/src/types/common.type";
import type { IAccounting } from "../../../../../../libs/shared/src/types/financial-service/accounting/accounting-common.type";
import type { IAccountingFixedAsset } from "../../../../../../libs/shared/src/types/financial-service/accounting/accounting-fixed-asset.type";
export declare function byVoucher(connection: IConnection, voucherId: string, query: byVoucher.Query): Promise<byVoucher.Output>;
export declare namespace byVoucher {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Output = Primitive<IResponse<IAccountingFixedAsset.IAcquisitionDetail>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/fixed-assets/by-voucher/:voucherId";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (voucherId: string, query: byVoucher.Query) => string;
}
