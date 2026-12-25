/// <reference types="multer" />
import { tags } from 'typia';
import { BaseResponse } from '../common.type';
import { IPartnerAddress } from './ipartner-address';
import { IPartnerTag } from './ipartner-tag';
import { IPartnerCategory } from './ipartner-category';
import { PartnerIdentityType } from '../../enum';
export declare namespace IPartner {
    interface ICreate {
        branch_id?: number;
        user_id?: string;
        created_by_id: string;
        attachment_id?: number;
        uuid?: string;
        first_name?: string;
        last_name?: string;
        display_name?: string;
        email?: string & tags.Format<'email'>;
        phone?: string;
        company_name?: string;
        day_of_birth?: string & tags.Format<'date-time'>;
        code?: string;
        active?: boolean;
        orders_count?: number;
        accepts_marketing?: boolean;
        is_employee?: boolean;
        is_company?: boolean;
        is_customer?: boolean;
        is_supplier?: boolean;
        tax_code?: string;
        website?: string;
        company_address?: string;
        note?: string;
        gender?: number & tags.Maximum<1>;
        tagIds?: string[];
        partnerCategoryIds?: number[];
        website_user_uuid?: string;
        identity_number?: string;
        identity_type?: PartnerIdentityType;
        nationality?: string;
        owner_id?: string;
        sale_payment_term_id?: number | null;
        purchase_payment_term_id?: number | null;
    }
    type TypePartnerUpload = 'customer' | 'supplier';
    interface IUpload {
        fileUpload: Express.Multer.File;
        type: TypePartnerUpload;
    }
    interface IFindIdentityNumbersInput {
        shop_id: string;
        ids: (number | string)[];
    }
    interface IIdentityNumberItem {
        id: number | string;
        identity_number: string | null;
    }
    type IFindIdentityNumbersResponse = IIdentityNumberItem[];
    type IUpdate = Partial<ICreate>;
    interface IPartnerResponse extends BaseResponse {
        shop_id: number | string;
        uuid?: string | null;
        branch_id?: number | string | null;
        created_by_id?: string | null;
        user_id?: number | string | null;
        attachment_id?: number | string | null;
        first_name?: string | null;
        last_name?: string | null;
        display_name?: string | null;
        email?: string | null;
        phone?: string | null;
        company_name?: string | null;
        day_of_birth?: string | null;
        code?: string | null;
        active: boolean;
        orders_count?: number | null;
        accepts_marketing: boolean;
        is_employee: boolean;
        is_company: boolean;
        is_customer: boolean;
        is_supplier: boolean;
        tax_code?: string | null;
        website?: string | null;
        company_address?: string | null;
        note?: string | null;
        gender?: number | null;
        tags?: null | IPartnerTag.IPartnerTagResponse[];
        addresses?: null | IPartnerAddress.IPartnerAddressResponse[];
        partnerCategories?: null | IPartnerCategory.IResponse[];
        website_user_uuid?: string | null;
        identity_number?: string | null;
        identity_type?: string | null;
        nationality?: string | null;
        last_order?: string | null;
        source_lead_id?: number | string | null;
        owner_id?: number | string | null;
        sale_payment_term_id?: number | string | null;
        purchase_payment_term_id?: number | string | null;
    }
    interface IPartnerListItem extends IPartnerResponse {
        last_contact_at: Date | string | null;
        open_opportunity_count: number | null;
    }
    interface IPartnerCrmStatsRef {
        uuid: string | null;
        id: number | string | null;
    }
    interface IPartnerCrmStatsRpcInput {
        shop_id: number | string;
        partner_refs: IPartnerCrmStatsRef[];
        scoped_owner_ids?: (number | string)[];
    }
    interface IPartnerCrmStatsItem {
        partner_uuid: string | null;
        partner_id: number | string | null;
        last_contact_at: Date | string | null;
        open_opportunity_count: number;
    }
    interface IPartnerCrmStatsResponse {
        items: IPartnerCrmStatsItem[];
    }
    interface IUpdateWebsite {
        attachment_id?: number & tags.Type<'int32'>;
        first_name?: string;
        display_name?: string;
        phone?: string;
        day_of_birth?: string & tags.Format<'date-time'>;
        accepts_marketing?: boolean;
        website?: string;
        gender?: number & tags.Maximum<1>;
    }
    interface IKpiSummary {
        ltv: number;
        deals_count: number;
        deals_won_count: number;
        last_contact_at: string | null;
        owner_id: number | string | null;
    }
    interface IResolveCheckoutCustomerInput {
        shop_id: string;
        full_name: string;
        phone: string;
        email?: string;
        address: string;
        province: string;
        ward: string;
        district?: string;
        country?: string;
    }
    interface IResolveCheckoutCustomerResponse {
        partner_uuid: string;
        shipping_address_id: number | string;
        phone: string;
        email: string | null;
    }
}
