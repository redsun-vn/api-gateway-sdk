import { tags } from 'typia';
import { BaseResponse } from '../common.type';
export declare namespace IWalletTransaction {
    interface IExportQuery {
        wallet_uuid: string & tags.Format<'uuid'>;
        time_zone?: string;
    }
    interface IResponse extends BaseResponse {
        amount: string | number;
        transactionType: string;
        description?: string | null;
        wallet_uuid: string;
        reason?: string | null;
        document_kind?: string | null;
        document_no?: string | null;
    }
}
