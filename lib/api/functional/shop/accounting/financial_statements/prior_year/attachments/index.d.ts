import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../../libs/shared/src/types/common.type";
import type { IAccounting } from "../../../../../../../libs/shared/src/types/financial-service/accounting/accounting-common.type";
export declare function openEvidence(connection: IConnection, id: string, fileId: string, query: openEvidence.Query): Promise<openEvidence.Output>;
export declare namespace openEvidence {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Output = Primitive<IResponse<IAccounting.IAttachmentLink>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/financial-statements/:id/prior-year/attachments/:fileId";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (id: string, fileId: string, query: openEvidence.Query) => string;
}
