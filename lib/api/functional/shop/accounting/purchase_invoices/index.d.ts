import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../libs/shared/src/types/common.type";
import type { IAccounting } from "../../../../../libs/shared/src/types/financial-service/accounting/accounting-common.type";
import type { IAccountingPurchaseInvoice } from "../../../../../libs/shared/src/types/financial-service/accounting/accounting-purchase-invoice.type";
import type { IAccountingVoucherCorrection } from "../../../../../libs/shared/src/types/financial-service/accounting/accounting-voucher-correction.type";
import type { IAccountingVoucher } from "../../../../../libs/shared/src/types/financial-service/accounting/accounting-voucher.type";
export * as replacement_requests from "./replacement_requests";
export * as reversal_requests from "./reversal_requests";
export * as receipt_matches from "./receipt_matches";
export * as confirm_adjustment from "./confirm_adjustment";
export * as $import from "./$import";
export * as original_file from "./original_file";
export * as attachments from "./attachments";
export declare function receipts(connection: IConnection, query: receipts.Query): Promise<receipts.Output>;
export declare namespace receipts {
    type Query = Resolved<IAccountingPurchaseInvoice.IFormQuery>;
    type Output = Primitive<IResponse<Array<IAccountingPurchaseInvoice.IReceipt>>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/purchase-invoices/receipts";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: receipts.Query) => string;
}
export declare function charges(connection: IConnection, query: charges.Query): Promise<charges.Output>;
export declare namespace charges {
    type Query = Resolved<IAccountingPurchaseInvoice.IChargeQuery>;
    type Output = Primitive<IResponse<Array<IAccountingPurchaseInvoice.IOpenCharge>>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/purchase-invoices/charges";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: charges.Query) => string;
}
export declare function originals(connection: IConnection, query: originals.Query): Promise<originals.Output>;
export declare namespace originals {
    type Query = Resolved<IAccountingPurchaseInvoice.IFormQuery>;
    type Output = Primitive<IResponse<Array<IAccountingPurchaseInvoice.IOriginal>>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/purchase-invoices/originals";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: originals.Query) => string;
}
export declare function suggestions(connection: IConnection, query: suggestions.Query): Promise<suggestions.Output>;
export declare namespace suggestions {
    type Query = Resolved<IAccountingPurchaseInvoice.IFormQuery>;
    type Output = Primitive<IResponse<IAccountingPurchaseInvoice.ISuggestions>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/purchase-invoices/suggestions";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: suggestions.Query) => string;
}
export declare function same(connection: IConnection, query: same.Query): Promise<same.Output>;
export declare namespace same {
    type Query = Resolved<IAccountingPurchaseInvoice.IFormQuery>;
    type Output = Primitive<IResponse<IAccountingPurchaseInvoice.ISame>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/purchase-invoices/same";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: same.Query) => string;
}
export declare function submit(connection: IConnection, id: string, query: submit.Query, data: submit.Input): Promise<submit.Output>;
export declare namespace submit {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Input = Resolved<IAccountingVoucher.ISubmit>;
    type Output = Primitive<IResponse<IAccountingVoucher.ISubmitted>>;
    const METADATA: {
        readonly method: "PUT";
        readonly path: "/shop/accounting/purchase-invoices/:id/submit";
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
        readonly path: "/shop/accounting/purchase-invoices/:id/withdraw";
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
        readonly path: "/shop/accounting/purchase-invoices/:id/approve";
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
        readonly path: "/shop/accounting/purchase-invoices/:id/reject";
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
        readonly path: "/shop/accounting/purchase-invoices/:id/void";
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
    type Input = Resolved<IAccountingVoucherCorrection.IReverse>;
    type Output = Primitive<IResponse<IAccountingVoucherCorrection.IReversed>>;
    const METADATA: {
        readonly method: "PUT";
        readonly path: "/shop/accounting/purchase-invoices/:id/reverse";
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
export declare function claim(connection: IConnection, id: string, query: claim.Query): Promise<claim.Output>;
export declare namespace claim {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Output = Primitive<IResponse<IAccounting.IDone>>;
    const METADATA: {
        readonly method: "PUT";
        readonly path: "/shop/accounting/purchase-invoices/:id/claim";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (id: string, query: claim.Query) => string;
}
export declare function list(connection: IConnection, query: list.Query): Promise<list.Output>;
export declare namespace list {
    type Query = Resolved<IAccountingPurchaseInvoice.IQuery>;
    type Output = Primitive<IResponse<IAccountingPurchaseInvoice.IList>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/purchase-invoices";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: list.Query) => string;
}
export declare function $export(connection: IConnection, query: $export.Query): Promise<void>;
export declare namespace $export {
    type Query = Resolved<IAccountingPurchaseInvoice.IQuery>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/purchase-invoices/export";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: $export.Query) => string;
}
export declare function print(connection: IConnection, id: string, query: print.Query): Promise<print.Output>;
export declare namespace print {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Output = Primitive<IResponse<IAccountingPurchaseInvoice.IPrint>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/purchase-invoices/:id/print";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (id: string, query: print.Query) => string;
}
export declare function detail(connection: IConnection, id: string, query: detail.Query): Promise<detail.Output>;
export declare namespace detail {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Output = Primitive<IResponse<IAccountingPurchaseInvoice.IDetail>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/purchase-invoices/:id";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (id: string, query: detail.Query) => string;
}
export declare function create(connection: IConnection, query: create.Query, data: create.Input): Promise<create.Output>;
export declare namespace create {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Input = Resolved<IAccountingPurchaseInvoice.ICreate>;
    type Output = Primitive<IResponse<IAccountingVoucher.ISaved>>;
    const METADATA: {
        readonly method: "POST";
        readonly path: "/shop/accounting/purchase-invoices";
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
export declare function update(connection: IConnection, id: string, query: update.Query, data: update.Input): Promise<update.Output>;
export declare namespace update {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Input = Resolved<IAccountingPurchaseInvoice.IUpdate>;
    type Output = Primitive<IResponse<IAccountingVoucher.ISaved>>;
    const METADATA: {
        readonly method: "PUT";
        readonly path: "/shop/accounting/purchase-invoices/:id";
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
export declare function remove(connection: IConnection, id: string, query: remove.Query): Promise<remove.Output>;
export declare namespace remove {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Output = Primitive<IResponse<IAccounting.IDone>>;
    const METADATA: {
        readonly method: "DELETE";
        readonly path: "/shop/accounting/purchase-invoices/:id";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (id: string, query: remove.Query) => string;
}
