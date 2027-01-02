import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../libs/shared/src/types/common.type";
import type { IAccountingFixedAsset } from "../../../../../libs/shared/src/types/financial-service/accounting/accounting-fixed-asset.type";
export declare function find(connection: IConnection, query: find.Query): Promise<find.Output>;
export declare namespace find {
    type Query = Resolved<IAccountingFixedAsset.IRegisterQuery>;
    type Output = Primitive<IResponse<IAccountingFixedAsset.IRegister>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/fixed-asset-register";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: find.Query) => string;
}
export declare function entries(connection: IConnection, query: entries.Query): Promise<entries.Output>;
export declare namespace entries {
    type Query = Resolved<IAccountingFixedAsset.IRegisterEntryQuery>;
    type Output = Primitive<IResponse<IAccountingFixedAsset.IRegisterEntries>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/fixed-asset-register/entries";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: entries.Query) => string;
}
export declare function differences(connection: IConnection, query: differences.Query): Promise<differences.Output>;
export declare namespace differences {
    type Query = Resolved<IAccountingFixedAsset.IRegisterQuery>;
    type Output = Primitive<IResponse<IAccountingFixedAsset.IRegisterDifferences>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/fixed-asset-register/differences";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: differences.Query) => string;
}
export declare function $export(connection: IConnection, query: $export.Query): Promise<void>;
export declare namespace $export {
    type Query = Resolved<IAccountingFixedAsset.IRegisterExportQuery>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/fixed-asset-register/export";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: $export.Query) => string;
}
