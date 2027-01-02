import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../libs/shared/src/types/common.type";
import type { IAccounting } from "../../../../../libs/shared/src/types/financial-service/accounting/accounting-common.type";
import type { IAccountingFixedAsset } from "../../../../../libs/shared/src/types/financial-service/accounting/accounting-fixed-asset.type";
import type { IAccountingVoucherCorrection } from "../../../../../libs/shared/src/types/financial-service/accounting/accounting-voucher-correction.type";
import type { IAccountingVoucher } from "../../../../../libs/shared/src/types/financial-service/accounting/accounting-voucher.type";
export * as reversal_requests from "./reversal_requests";
export * as acquisitions from "./acquisitions";
export * as by_voucher from "./by_voucher";
export * as acquisition from "./acquisition";
export * as attachments from "./attachments";
export * as opening from "./opening";
export * as confirm_acquisition from "./confirm_acquisition";
export declare function submit(connection: IConnection, id: string, query: submit.Query, data: submit.Input): Promise<submit.Output>;
export declare namespace submit {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Input = Resolved<IAccountingVoucher.ISubmit>;
    type Output = Primitive<IResponse<IAccountingVoucher.ISubmitted>>;
    const METADATA: {
        readonly method: "PUT";
        readonly path: "/shop/accounting/fixed-assets/:id/submit";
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
    const path: (id: string, query: submit.Query) => string;
}
export declare function withdraw(connection: IConnection, id: string, query: withdraw.Query): Promise<withdraw.Output>;
export declare namespace withdraw {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Output = Primitive<IResponse<IAccounting.IDone>>;
    const METADATA: {
        readonly method: "PUT";
        readonly path: "/shop/accounting/fixed-assets/:id/withdraw";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (id: string, query: withdraw.Query) => string;
}
export declare function approve(connection: IConnection, id: string, query: approve.Query, data: approve.Input): Promise<approve.Output>;
export declare namespace approve {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Input = Resolved<IAccountingVoucher.IApprove>;
    type Output = Primitive<IResponse<IAccountingVoucher.IApproved>>;
    const METADATA: {
        readonly method: "PUT";
        readonly path: "/shop/accounting/fixed-assets/:id/approve";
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
    const path: (id: string, query: approve.Query) => string;
}
export declare function reject(connection: IConnection, id: string, query: reject.Query, data: reject.Input): Promise<reject.Output>;
export declare namespace reject {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Input = Resolved<IAccounting.IReason>;
    type Output = Primitive<IResponse<IAccounting.IDone>>;
    const METADATA: {
        readonly method: "PUT";
        readonly path: "/shop/accounting/fixed-assets/:id/reject";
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
    const path: (id: string, query: reject.Query) => string;
}
export declare function $void(connection: IConnection, id: string, query: $void.Query, data: $void.Input): Promise<$void.Output>;
export declare namespace $void {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Input = Resolved<IAccounting.IReason>;
    type Output = Primitive<IResponse<IAccounting.IDone>>;
    const METADATA: {
        readonly method: "PUT";
        readonly path: "/shop/accounting/fixed-assets/:id/void";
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
    const path: (id: string, query: $void.Query) => string;
}
export declare function reverse(connection: IConnection, id: string, query: reverse.Query, data: reverse.Input): Promise<reverse.Output>;
export declare namespace reverse {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Input = Resolved<IAccounting.IReason>;
    type Output = Primitive<IResponse<IAccountingVoucherCorrection.IReversed>>;
    const METADATA: {
        readonly method: "PUT";
        readonly path: "/shop/accounting/fixed-assets/:id/reverse";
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
    const path: (id: string, query: reverse.Query) => string;
}
export declare function create(connection: IConnection, query: create.Query, data: create.Input): Promise<create.Output>;
export declare namespace create {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Input = Resolved<IAccountingFixedAsset.ICreate>;
    type Output = Primitive<IResponse<IAccountingFixedAsset.IDocumentSaved>>;
    const METADATA: {
        readonly method: "POST";
        readonly path: "/shop/accounting/fixed-assets";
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
    const path: (query: create.Query) => string;
}
export declare function remove(connection: IConnection, id: string, query: remove.Query): Promise<remove.Output>;
export declare namespace remove {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Output = Primitive<IResponse<IAccounting.IDone>>;
    const METADATA: {
        readonly method: "DELETE";
        readonly path: "/shop/accounting/fixed-assets/:id";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (id: string, query: remove.Query) => string;
}
export declare function list(connection: IConnection, query: list.Query): Promise<list.Output>;
export declare namespace list {
    type Query = Resolved<IAccountingFixedAsset.IQuery>;
    type Output = Primitive<IResponse<IAccountingFixedAsset.IList>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/fixed-assets";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: list.Query) => string;
}
export declare function options(connection: IConnection, query: options.Query): Promise<options.Output>;
export declare namespace options {
    type Query = Resolved<IAccountingFixedAsset.IOptionQuery>;
    type Output = Primitive<IResponse<IAccountingFixedAsset.IOptionList>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/fixed-assets/options";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: options.Query) => string;
}
export declare function form(connection: IConnection, query: form.Query): Promise<form.Output>;
export declare namespace form {
    type Query = Resolved<IAccountingFixedAsset.IFormQuery>;
    type Output = Primitive<IResponse<IAccountingFixedAsset.IForm>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/fixed-assets/form";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: form.Query) => string;
}
export declare function $export(connection: IConnection, query: $export.Query): Promise<void>;
export declare namespace $export {
    type Query = Resolved<IAccountingFixedAsset.IQuery>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/fixed-assets/export";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: $export.Query) => string;
}
export declare function detail(connection: IConnection, id: string, query: detail.Query): Promise<detail.Output>;
export declare namespace detail {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Output = Primitive<IResponse<IAccountingFixedAsset.IDetail>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/fixed-assets/:id";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (id: string, query: detail.Query) => string;
}
export declare function update(connection: IConnection, id: string, query: update.Query, data: update.Input): Promise<update.Output>;
export declare namespace update {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Input = Resolved<IAccountingFixedAsset.IUpdate>;
    type Output = Primitive<IResponse<IAccountingFixedAsset.ISaved>>;
    const METADATA: {
        readonly method: "PUT";
        readonly path: "/shop/accounting/fixed-assets/:id";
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
    const path: (id: string, query: update.Query) => string;
}
