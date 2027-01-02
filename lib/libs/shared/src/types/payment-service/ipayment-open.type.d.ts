export declare namespace IPaymentOpen {
    interface IRequest {
        order_uuid?: string;
        debt_uuid?: string;
        payment_method_id: number | string;
        bank_account_id?: number | string;
        cancel_token?: string;
    }
    interface IAccount {
        bankName?: string | null;
        accountName?: string | null;
        accountNumber?: string | null;
        bankCode?: string | null;
        bankBin?: string | null;
    }
    interface IOpened {
        uuid: string;
        code: string;
        status: string;
        shop_id: string;
        target: string;
        amount: number;
        amountIn: number;
        amountDue: number;
        payment_method_id: string;
        expDate?: string | null;
        bankAccount?: IAccount | null;
        cancel_token?: string;
    }
    interface ICancel {
        uuid: string;
        cancel_token: string;
    }
}
