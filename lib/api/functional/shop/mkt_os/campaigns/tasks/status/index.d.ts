import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../../libs/shared/src/types/common.type";
import type { IMktOsCampaign } from "../../../../../../../libs/shared/src/types/crm-service/imkt-os-campaign";
export declare function setTaskStatus(connection: IConnection, id: number, taskId: number, body: setTaskStatus.Input): Promise<setTaskStatus.Output>;
export declare namespace setTaskStatus {
    type Input = Resolved<IMktOsCampaign.ITaskStatusRequest>;
    type Output = Primitive<IResponse<IMktOsCampaign.ITask>>;
    const METADATA: {
        readonly method: "PATCH";
        readonly path: "/shop/mkt-os/campaigns/:id/tasks/:taskId/status";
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
    const path: (id: number, taskId: number) => string;
}
