import { tags } from 'typia';
import { BaseResponse } from '../common.type';
export declare namespace ITax {
    type TaxType = 'rated' | 'zero' | 'exempt' | 'not_declared';
    interface ITaxLevelFrom {
        taxType: TaxType | null;
        ratePercentage: number;
        effectiveFrom: string;
    }
    interface ITaxPeriod extends ITaxLevelFrom {
        id: string;
        note: string | null;
    }
    interface ICreateTaxPeriod {
        taxType: TaxType;
        ratePercentage: number;
        effectiveFrom: string;
        note?: string | null;
    }
    interface IResolveTaxQuery {
        date: string;
        codes?: string[];
        tax_ids?: string[];
    }
    interface IResolvedTax {
        found: boolean;
        tax_id: string | null;
        code: string | null;
        name: string | null;
        taxType: TaxType | null;
        ratePercentage: number | null;
        rate: number | null;
        effectiveFrom: string | null;
    }
    interface IStatutoryRate {
        rate_key: 'zero' | 'low' | 'standard' | 'reduced';
        ratePercentage: number;
        effectiveFrom: string;
        effectiveTo: string | null;
        source: string;
        checkedAt: string;
    }
    interface IResolveTaxResponse {
        date: string;
        items: IResolvedTax[];
        statutory: {
            covered: boolean;
            rates: IStatutoryRate[];
        };
    }
    interface ICreateTax {
        shop_id?: number & tags.Type<'uint64'>;
        taxType?: TaxType | null;
        name?: string;
        code: string;
        description?: string | null;
        rate: number;
        ratePercentage: number & tags.Type<'int32'>;
        active?: boolean;
    }
    interface IUpdateTax {
        taxType?: TaxType | null;
        name?: string;
        code?: string;
        description?: string | null;
        rate?: number;
        ratePercentage?: number & tags.Type<'int32'>;
        active?: boolean;
    }
    interface IDetailTaxResponse extends BaseResponse {
        shop_id: number | string | null;
        code: string;
        name?: string | null;
        description?: string | null;
        rate: number | string;
        ratePercentage: number | string;
        active?: boolean;
        taxType?: string | null;
        upcoming?: ITaxLevelFrom | null;
        periods?: ITaxPeriod[];
    }
}
