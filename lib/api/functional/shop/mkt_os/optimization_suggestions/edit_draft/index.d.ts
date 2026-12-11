import type { IConnection, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../libs/shared/src/types/common.type";
import type { IMktOsOptimization } from "../../../../../../libs/shared/src/types/crm-service/imkt-os-optimization";
export declare function editDraft(connection: IConnection, id: number): Promise<editDraft.Output>;
export declare namespace editDraft {
    type Output = Primitive<IResponse<IMktOsOptimization.IEditDraft>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/mkt-os/optimization-suggestions/:id/edit-draft";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (id: number) => string;
}
