import type { IConnection, Primitive, Resolved } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../libs/shared/src/types/common.type";
import type { IStaff } from "../../../../../../libs/shared/src/types/istaff";
export declare function getMyLanguage(connection: IConnection): Promise<getMyLanguage.Output>;
export declare namespace getMyLanguage {
    type Output = Primitive<IResponse<IStaff.IMyLanguage>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/staff/me/language";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: () => string;
}
export declare function setMyLanguage(connection: IConnection, input: setMyLanguage.Input): Promise<setMyLanguage.Output>;
export declare namespace setMyLanguage {
    type Input = Resolved<IStaff.ISetMyLanguage>;
    type Output = Primitive<IResponse<IStaff.ISetMyLanguageResult>>;
    const METADATA: {
        readonly method: "PATCH";
        readonly path: "/shop/staff/me/language";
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
