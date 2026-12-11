import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../libs/shared/src/types/common.type";
import type { IPointPartner } from "../../../../../libs/shared/src/types/loyalty-service/ipoint-partner";
export declare function bulkActive(connection: IConnection, data: bulkActive.Input): Promise<bulkActive.Output>;
export declare namespace bulkActive {
    type Input = Resolved<IPointPartner.IBulkActive>;
    type Output = Primitive<IResponse<IPointPartner.IBulkActiveResult>>;
    const METADATA: {
        readonly method: "POST";
        readonly path: "/shop/point-partners/bulk-active";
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
    const path: () => string;
}
