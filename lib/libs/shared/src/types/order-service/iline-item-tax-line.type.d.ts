import { tags } from 'typia';
import { BaseResponse } from '../common.type';
export declare namespace ILineItemTaxLine {
    interface IInputLineItemTaxLine {
        id?: string;
        name?: string;
        code: string;
        rate: number;
        ratePercentage: number;
        tax_type?: string | null;
    }
    interface ICreateLineItemTaxLine {
        shop_id?: number & tags.Type<'uint64'>;
        line_item_id: number & tags.Type<'uint64'>;
        name: string;
        code: string;
        rate: number;
        ratePercentage: number;
        userId?: string;
    }
    interface ICreateLineItemTaxLineKafka extends ICreateLineItemTaxLine {
        shop_id: number & tags.Type<'uint64'>;
    }
    interface IUpdateLineItemTaxLine {
        name?: string;
        code?: string;
        rate?: number;
        ratePercentage?: number;
        userId?: string;
    }
    interface IDetailLineItemTaxLineResponse extends BaseResponse {
        shop_id?: number | string | null;
        line_item_id?: number | string | null;
        name: string;
        code: string;
        rate: number | string;
        ratePercentage: number | string;
        tax_type?: string | null;
    }
}
