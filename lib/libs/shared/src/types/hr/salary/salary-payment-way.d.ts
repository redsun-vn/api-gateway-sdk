export declare namespace ISalaryPaymentWay {
    interface IWay {
        kind: string;
        available: boolean;
        reason?: string;
    }
    interface IResponse {
        uses_vouchers: boolean;
        ways: IWay[];
    }
}
