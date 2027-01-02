import { IAccounting } from './accounting-common.type';
import { IAccountingFixedAsset } from './accounting-fixed-asset.type';
import { IAccountingVoucher } from './accounting-voucher.type';
export declare namespace IAccountingAssetTransfer {
    interface IQuery extends IAccounting.IPageQuery {
        s?: string;
        from?: string;
        to?: string;
        from_branch_id?: string;
        to_branch_id?: string;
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
        transferred_on: string;
        asset_id: string;
        asset_code: string;
        asset_name: string;
        from_branch_id: string;
        from_branch_name: string | null;
        to_branch_id: string;
        to_branch_name: string | null;
        cost: string;
        created_by: string;
        status: string;
        marks: string[];
    }
    interface IList extends IAccounting.IPage, IAccountingFixedAsset.IBooks {
        rows: IRow[];
        counts: Record<string, number>;
    }
    interface ICreate {
        transferred_on: string;
        asset_id: string;
        to_branch_id: string;
        to_department_id: string;
        reason: string;
    }
    interface IUpdate extends ICreate {
        content_version: number;
    }
    interface ITransfer extends IAccountingFixedAsset.IDocumentState {
        asset: IAccountingFixedAsset.IOption;
        from_branch_id: string;
        from_branch_name: string | null;
        from_department_id: string | null;
        from_department_name: string | null;
        to_branch_id: string;
        to_branch_name: string | null;
        to_department_id: string;
        to_department_name: string | null;
        to_cost_type: string | null;
        cost: string;
        accumulated_depreciation: string;
        net_book_value: string;
        posted_from: string | null;
    }
    interface IDetail extends IAccountingVoucher.IDetail {
        transfer: ITransfer;
    }
}
