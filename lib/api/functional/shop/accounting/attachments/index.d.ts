import type { IConnection, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../libs/shared/src/types/common.type";
import type { IAccounting } from "../../../../../libs/shared/src/types/financial-service/accounting/accounting-common.type";
export declare function upload(connection: IConnection): Promise<upload.Output>;
export declare namespace upload {
    type Output = Primitive<IResponse<IAccounting.IUploadedFile>>;
    const METADATA: {
        readonly method: "POST";
        readonly path: "/shop/accounting/attachments";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 201;
    };
    const path: () => string;
}
