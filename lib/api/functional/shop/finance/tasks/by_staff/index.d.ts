import type { IConnection, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../libs/shared/src/types/common.type";
import type { IFinanceTask } from "../../../../../../libs/shared/src/types/financial-service/accounting/accounting-work-task.type";
export declare function byStaff(connection: IConnection): Promise<byStaff.Output>;
export declare namespace byStaff {
    type Output = Primitive<IResponse<Array<IFinanceTask.IStaffCount>>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/finance/tasks/by-staff";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: () => string;
}
