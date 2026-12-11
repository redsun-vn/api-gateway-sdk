import type { IConnection, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../libs/shared/src/types/common.type";
import type { IPointPartner } from "../../../../../libs/shared/src/types/loyalty-service/ipoint-partner";
export declare function quickFilters(connection: IConnection): Promise<quickFilters.Output>;
export declare namespace quickFilters {
    type Output = Primitive<IResponse<IPointPartner.IQuickFiltersResult>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/point-partners/quick-filters";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: () => string;
}
