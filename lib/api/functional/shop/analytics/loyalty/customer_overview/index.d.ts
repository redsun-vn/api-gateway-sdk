import type { IConnection, Primitive } from "@nestia/fetcher";
import type { IAnalyticsLoyalty } from "../../../../../../libs/shared/src/types/analytics-service/ianalytics-loyalty.type";
import type { IResponse } from "../../../../../../libs/shared/src/types/common.type";
export declare function customerOverview(connection: IConnection): Promise<customerOverview.Output>;
export declare namespace customerOverview {
    type Output = Primitive<IResponse<IAnalyticsLoyalty.ICustomerOverview>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/analytics/loyalty/customer-overview";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: () => string;
}
