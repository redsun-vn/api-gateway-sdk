import type { IConnection, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../libs/shared/src/types/common.type";
import type { ILoyaltyOverviewInsights } from "../../../../../libs/shared/src/types/crm-service/iloyalty-overview-insight";
export declare function get(connection: IConnection): Promise<get.Output>;
export declare namespace get {
    type Output = Primitive<IResponse<null | ILoyaltyOverviewInsights.IResponse>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/loyalty/overview-insights";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: () => string;
}
