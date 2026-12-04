import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../libs/shared/src/types/common.type";
import type { IDmsSharing } from "../../../../../../libs/shared/src/types/workspace-service/idms-sharing";
export declare function sanityIssues(connection: IConnection, query: sanityIssues.Query): Promise<sanityIssues.Output>;
export declare namespace sanityIssues {
    type Query = Resolved<IDmsSharing.ISanityQuery>;
    type Output = Primitive<IResponse<IDmsSharing.ISanityPage>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/workspace/dms/sanity-issues";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: sanityIssues.Query) => string;
}
