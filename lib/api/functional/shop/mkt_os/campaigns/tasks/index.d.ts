import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../libs/shared/src/types/common.type";
import type { IMktOsCampaign } from "../../../../../../libs/shared/src/types/crm-service/imkt-os-campaign";
export * as status from "./status";
export * as subtasks from "./subtasks";
export * as attachments from "./attachments";
export * as comments from "./comments";
export declare function listTasks(connection: IConnection, id: number, query: listTasks.Query): Promise<listTasks.Output>;
export declare namespace listTasks {
    type Query = Resolved<IMktOsCampaign.ITaskListQuery>;
    type Output = Primitive<IResponse<IMktOsCampaign.ITaskListResponse>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/mkt-os/campaigns/:id/tasks";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (id: number, query: listTasks.Query) => string;
}
export declare function createTask(connection: IConnection, id: number, body: createTask.Input): Promise<createTask.Output>;
export declare namespace createTask {
    type Input = Resolved<IMktOsCampaign.ITaskCreateRequest>;
    type Output = Primitive<IResponse<IMktOsCampaign.ITask>>;
    const METADATA: {
        readonly method: "POST";
        readonly path: "/shop/mkt-os/campaigns/:id/tasks";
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
export declare function updateTask(connection: IConnection, id: number, taskId: number, body: updateTask.Input): Promise<updateTask.Output>;
export declare namespace updateTask {
    type Input = Resolved<IMktOsCampaign.ITaskUpdateRequest>;
    type Output = Primitive<IResponse<IMktOsCampaign.ITask>>;
    const METADATA: {
        readonly method: "PATCH";
        readonly path: "/shop/mkt-os/campaigns/:id/tasks/:taskId";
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
export declare function deleteTask(connection: IConnection, id: number, taskId: number): Promise<deleteTask.Output>;
export declare namespace deleteTask {
    type Output = Primitive<IResponse<IMktOsCampaign.ITaskDeleted>>;
    const METADATA: {
        readonly method: "DELETE";
        readonly path: "/shop/mkt-os/campaigns/:id/tasks/:taskId";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (id: number, taskId: number) => string;
}
export declare function detail(connection: IConnection, id: number, taskId: number): Promise<detail.Output>;
export declare namespace detail {
    type Output = Primitive<IResponse<IMktOsCampaign.ITaskDetail>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/mkt-os/campaigns/:id/tasks/:taskId";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (id: number, taskId: number) => string;
}
