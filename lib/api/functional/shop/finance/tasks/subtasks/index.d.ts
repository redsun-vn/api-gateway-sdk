import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../libs/shared/src/types/common.type";
import type { ITaskCollab } from "../../../../../../libs/shared/src/types/crm-service/itask-collab";
export declare function createSubtask(connection: IConnection, id: number, body: createSubtask.Input): Promise<createSubtask.Output>;
export declare namespace createSubtask {
    type Input = Resolved<ITaskCollab.ISubtaskRequest>;
    type Output = Primitive<IResponse<ITaskCollab.ITaskRow>>;
    const METADATA: {
        readonly method: "POST";
        readonly path: "/shop/finance/tasks/:id/subtasks";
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
    const path: (id: number) => string;
}
