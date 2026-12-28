import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../libs/shared/src/types/common.type";
import type { IAccountingPostingQueue } from "../../../../../../libs/shared/src/types/financial-service/accounting/accounting-posting-queue.type";
export declare function verificationReport(connection: IConnection, query: verificationReport.Query): Promise<verificationReport.Output>;
export declare namespace verificationReport {
    type Query = Resolved<IAccountingPostingQueue.IVerificationQuery>;
    type Output = Primitive<IResponse<IAccountingPostingQueue.IVerificationReport>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/posting-queue/verification-report";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: verificationReport.Query) => string;
}
