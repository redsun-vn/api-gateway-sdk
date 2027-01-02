import { IAccounting } from './accounting-common.type';
import { IAccountingFixedAsset } from './accounting-fixed-asset.type';
import { IAccountingVoucher } from './accounting-voucher.type';
export declare namespace IAccountingAssetDisposal {
    type Method = 'sale' | 'scrap';
    interface IQuery extends IAccounting.IPageQuery {
        s?: string;
        from?: string;
        to?: string;
        branch_id?: string;
        method?: string;
        asset_id?: string;
        mine?: string;
        status?: string;
        sort?: string;
        direction?: 'asc' | 'desc';
    }
    interface IRow {
        id: string;
        legal_entity_id: string;
        document_no: string;
        disposed_on: string;
        asset_id: string;
        asset_code: string;
        asset_name: string;
        branch_id: string;
        branch_name: string | null;
        method: Method;
        net_book_value: string;
        proceeds: string | null;
        result: string | null;
        created_by: string;
        status: string;
        marks: string[];
    }
    interface IList extends IAccounting.IPage, IAccountingFixedAsset.IBooks {
        rows: IRow[];
        counts: Record<string, number>;
    }
    interface ICreate {
        disposed_on: string;
        asset_id: string;
        method: Method;
        reason: string;
        expected_price?: string | null;
    }
    interface IUpdate extends ICreate {
        content_version: number;
    }
    interface IRelated {
        type: string;
        id: string | null;
        document_no: string | null;
        date: string;
        amount: string;
        status: string;
    }
    interface IDisposal extends IAccountingFixedAsset.IDocumentState {
        asset: IAccountingFixedAsset.IOption;
        method: Method;
        expected_price: string | null;
        cost: string;
        accumulated_depreciation: string;
        net_book_value: string;
        proceeds: string | null;
        disposal_cost: string;
        result: string | null;
        awaiting_invoice: boolean;
        related: IRelated[];
    }
    interface IDetail extends IAccountingVoucher.IDetail {
        disposal: IDisposal;
    }
}
