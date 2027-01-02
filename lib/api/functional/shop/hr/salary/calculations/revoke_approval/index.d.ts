import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../../libs/shared/src/types/common.type";
import type { ISalaryCalculation } from "../../../../../../../libs/shared/src/types/hr/salary/salary-calculation";
export declare function revokeApproval(connection: IConnection, id: string, data: revokeApproval.Input): Promise<revokeApproval.Output>;
export declare namespace revokeApproval {
    type Input = Resolved<ISalaryCalculation.IRevokeApproval>;
    type Output = Primitive<IResponse<ISalaryCalculation.IResponse>>;
    const METADATA: {
        readonly method: "PUT";
        readonly path: "/shop/hr/salary/calculations/:id/revoke-approval";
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
    const path: (id: string) => string;
}
