import type { IConnection, Primitive, Resolved } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../libs/shared/src/types/common.type";
import type { IDmsCommon } from "../../../../../../libs/shared/src/types/workspace-service/idms-common";
import type { IDmsSharing } from "../../../../../../libs/shared/src/types/workspace-service/idms-sharing";
export declare function listRetention(connection: IConnection): Promise<listRetention.Output>;
export declare namespace listRetention {
    type Output = Primitive<IResponse<IDmsSharing.IRetentionList>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/workspace/dms/retention-policies";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: () => string;
}
export declare function upsertRetention(connection: IConnection, body: upsertRetention.Input): Promise<upsertRetention.Output>;
export declare namespace upsertRetention {
    type Input = Resolved<IDmsSharing.IUpsertRetention>;
    type Output = Primitive<IResponse<IDmsSharing.IRetentionPolicy>>;
    const METADATA: {
        readonly method: "PUT";
        readonly path: "/shop/workspace/dms/retention-policies";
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
    const path: () => string;
}
export declare function deleteRetention(connection: IConnection, id: IDmsCommon.Id): Promise<deleteRetention.Output>;
export declare namespace deleteRetention {
    type Output = Primitive<IResponse<IDmsSharing.IRetentionDeleted>>;
    const METADATA: {
        readonly method: "DELETE";
        readonly path: "/shop/workspace/dms/retention-policies/:id";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (id: IDmsCommon.Id) => string;
}
