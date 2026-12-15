export declare namespace IVietqr {
    type ITemplate = 'compact' | 'compact2' | 'qr_only' | 'print';
    interface IImageQuery {
        amount?: string;
        addInfo?: string;
    }
    interface IBank {
        bin: string;
        code: string;
        shortName: string;
        short_name: string;
        name: string;
    }
    type IBankListResponse = IBank[];
}
