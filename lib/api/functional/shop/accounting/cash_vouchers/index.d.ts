import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../libs/shared/src/types/common.type";
import type { IAccountingCashVoucher } from "../../../../../libs/shared/src/types/financial-service/accounting/accounting-cash-voucher.type";
import type { IAccounting } from "../../../../../libs/shared/src/types/financial-service/accounting/accounting-common.type";
export declare function list(connection: IConnection, query: list.Query): Promise<list.Output>;
export declare namespace list {
    type Query = Resolved<IAccountingCashVoucher.IQuery>;
    type Output = Primitive<IResponse<IAccountingCashVoucher.IList>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/cash-vouchers";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: list.Query) => string;
}
export declare function hints(connection: IConnection, query: hints.Query): Promise<hints.Output>;
export declare namespace hints {
    type Query = Resolved<IAccountingCashVoucher.IHintQuery>;
    type Output = Primitive<IResponse<IAccountingCashVoucher.IHints>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/cash-vouchers/hints";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: hints.Query) => string;
}
export declare function detail(connection: IConnection, id: string, query: detail.Query): Promise<detail.Output>;
export declare namespace detail {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Output = Primitive<IResponse<IAccountingCashVoucher.IDetail>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/cash-vouchers/:id";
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
    type Input = Resolved<IAccountingCashVoucher.ICreate>;
    type Output = Primitive<IResponse<IAccountingCashVoucher.ISaved>>;
    const METADATA: {
        readonly method: "POST";
        readonly path: "/shop/accounting/cash-vouchers";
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
    type Input = Resolved<IAccountingCashVoucher.IUpdate>;
    type Output = Primitive<IResponse<IAccountingCashVoucher.ISaved>>;
    const METADATA: {
        readonly method: "PUT";
        readonly path: "/shop/accounting/cash-vouchers/:id";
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
