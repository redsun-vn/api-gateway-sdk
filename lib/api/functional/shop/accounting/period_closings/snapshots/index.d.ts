import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../libs/shared/src/types/common.type";
import type { IAccounting } from "../../../../../../libs/shared/src/types/financial-service/accounting/accounting-common.type";
import type { IAccountingPeriodSnapshot } from "../../../../../../libs/shared/src/types/financial-service/accounting/accounting-period-snapshot.type";
export declare function snapshot(connection: IConnection, periodId: string, snapshotId: string, query: snapshot.Query): Promise<snapshot.Output>;
export declare namespace snapshot {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Output = Primitive<IResponse<IAccountingPeriodSnapshot.IDetail>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/period-closings/:periodId/snapshots/:snapshotId";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (periodId: string, snapshotId: string, query: snapshot.Query) => string;
}
