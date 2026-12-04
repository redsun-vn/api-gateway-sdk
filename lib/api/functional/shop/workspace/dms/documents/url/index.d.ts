import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../../libs/shared/src/types/common.type";
import type { IDmsCommon } from "../../../../../../../libs/shared/src/types/workspace-service/idms-common";
import type { IDmsSharing } from "../../../../../../../libs/shared/src/types/workspace-service/idms-sharing";
export declare function issueUrl(connection: IConnection, id: IDmsCommon.Id, query: issueUrl.Query): Promise<issueUrl.Output>;
export declare namespace issueUrl {
    type Query = Resolved<IDmsSharing.IUrlQuery>;
    type Output = Primitive<IResponse<IDmsSharing.IIssuedUrl>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/workspace/dms/documents/:id/url";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (id: IDmsCommon.Id, query: issueUrl.Query) => string;
}
