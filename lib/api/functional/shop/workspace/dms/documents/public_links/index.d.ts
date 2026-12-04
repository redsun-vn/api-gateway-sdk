import type { IConnection, Primitive, Resolved } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../../libs/shared/src/types/common.type";
import type { IDmsCommon } from "../../../../../../../libs/shared/src/types/workspace-service/idms-common";
import type { IDmsSharing } from "../../../../../../../libs/shared/src/types/workspace-service/idms-sharing";
export declare function listLinks(connection: IConnection, id: IDmsCommon.Id): Promise<listLinks.Output>;
export declare namespace listLinks {
    type Output = Primitive<IResponse<Array<IDmsSharing.ILinkRow>>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/workspace/dms/documents/:id/public-links";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (id: IDmsCommon.Id) => string;
}
export declare function createLink(connection: IConnection, id: IDmsCommon.Id, body: createLink.Input): Promise<createLink.Output>;
export declare namespace createLink {
    type Input = Resolved<IDmsSharing.ICreateLink>;
    type Output = Primitive<IResponse<IDmsSharing.ICreatedLink>>;
    const METADATA: {
        readonly method: "POST";
        readonly path: "/shop/workspace/dms/documents/:id/public-links";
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
    const path: (id: IDmsCommon.Id) => string;
}
