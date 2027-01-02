import { BaseResponse } from '../common.type';
import { CARD_TYPE } from '../../enum';
export declare namespace ICategoryCard {
    interface IDefaults {
        default_department_id?: string | null;
        accounts?: Array<{
            legal_entity_id: string;
            ledger_account_id: string | null;
        }>;
        cash_flow_line_code?: string | null;
    }
    interface ICreate extends IDefaults {
        type: string & CARD_TYPE;
        code?: string;
        name: string;
        active?: boolean;
        description?: string | null;
    }
    interface IUpdate extends IDefaults {
        name?: string;
        active?: boolean;
        description?: string | null;
    }
    interface IResponse extends BaseResponse {
        type: string;
        shop_id: number | string;
        active: boolean;
        code: string;
        name: string | null;
        description?: string | null;
        deleted_by?: number | string | null;
    }
}
