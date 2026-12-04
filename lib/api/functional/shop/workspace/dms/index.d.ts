import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../libs/shared/src/types/common.type";
import type { IDmsLibrary } from "../../../../../libs/shared/src/types/workspace-service/idms-library";
export * as documents from "./documents";
export * as events from "./events";
export * as folders from "./folders";
export * as retention_policies from "./retention_policies";
export * as sanity_issues from "./sanity_issues";
export * as match_rules from "./match_rules";
export * as search from "./search";
export * as saved_searches from "./saved_searches";
export * as settings from "./settings";
export * as quota from "./quota";
export * as shares from "./shares";
export * as embedding_status from "./embedding_status";
export * as public_links from "./public_links";
export * as tags from "./tags";
export * as document_types from "./document_types";
export declare function libraries(connection: IConnection, query: libraries.Query): Promise<libraries.Output>;
export declare namespace libraries {
    type Query = Resolved<IDmsLibrary.IListQuery>;
    type Output = Primitive<IResponse<Array<IDmsLibrary.IView>>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/workspace/dms/libraries";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: libraries.Query) => string;
}
