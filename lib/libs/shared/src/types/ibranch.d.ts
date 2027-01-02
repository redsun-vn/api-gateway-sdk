import { BaseProfile, BaseProfileResponse, BaseResponse } from './common.type';
import { IShop } from './ishop';
import { IStaff } from './istaff';
import { tags } from 'typia';
export declare namespace IBranch {
    interface ICreate extends BaseProfile {
        name: string & tags.MinLength<5>;
        active?: boolean;
        zipcode?: string;
        latitude?: string;
        longitude?: string;
        timeZone?: string;
        isDefault?: boolean;
        head_id?: string;
        legal_entity_id?: string;
    }
    interface IUpdate extends BaseProfile {
        staff_id?: string[];
        name?: string & tags.MinLength<5>;
        zipcode?: string;
        latitude?: string;
        longitude?: string;
        timeZone?: string;
        active?: boolean;
        isDefault?: boolean;
        head_id?: string;
    }
    interface IBranchResponse extends BaseProfileResponse, BaseResponse {
        shop_id: string | number;
        name: string;
        isDefault: boolean;
        active: boolean;
        zipcode?: null | string;
        latitude?: null | string;
        longitude?: null | string;
        timeZone: string;
        staffs?: IStaff.IStaffResponse[];
        shop?: IShop.IShopResponse;
        head_id?: string | null;
        legal_entity_id?: string | number | null;
    }
}
