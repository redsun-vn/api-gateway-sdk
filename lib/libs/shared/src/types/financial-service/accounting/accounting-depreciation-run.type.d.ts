import { IAccounting } from './accounting-common.type';
import { IAccountingFixedAsset } from './accounting-fixed-asset.type';
import { IAccountingVoucher } from './accounting-voucher.type';
export declare namespace IAccountingDepreciationRun {
    interface IQuery extends IAccounting.IPageQuery {
        from?: string;
        to?: string;
        mine?: string;
        status?: string;
        sort?: string;
        direction?: 'asc' | 'desc';
    }
    interface IRow {
        id: string;
        legal_entity_id: string;
        document_no: string;
        period_code: string;
        period_state: string;
        asset_count: number;
        total: string;
        created_by: string;
        approved_by: string | null;
        status: string;
        marks: string[];
    }
    interface IPeriodChoice {
        period_code: string;
        state: string;
        run_id: string | null;
        run_status: string | null;
        asset_count: number;
    }
    interface IList extends IAccounting.IPage, IAccountingFixedAsset.IBooks {
        rows: IRow[];
        counts: Record<string, number>;
        periods_not_run: IPeriodChoice[];
    }
    interface IPeriodQuery extends IAccounting.IScopeQuery {
        year?: string;
    }
    interface IPeriods {
        rows: IPeriodChoice[];
        suggested: string | null;
    }
    interface ICreate {
        period_code: string;
    }
    interface IRecalculate {
        content_version?: number;
    }
    interface IChanged {
        field: string;
        before: string | null;
        after: string | null;
        before_name: string | null;
        after_name: string | null;
        changed_by: string | null;
        changed_at: string;
    }
    interface ILine {
        asset_id: string;
        asset_code: string;
        asset_name: string;
        branch_id: string;
        branch_name: string | null;
        department_id: string | null;
        department_name: string | null;
        cost_type: string | null;
        cost: string;
        opening_accumulated: string;
        amount: string;
        net_book_value: string;
        monthly_amount: string;
        days: number;
        days_in_month: number;
        is_last_month: boolean;
        changes: IChanged[];
        acquisition_waiting: IAccountingFixedAsset.IDocument | null;
    }
    interface ILeftOut {
        asset_id: string;
        asset_code: string;
        asset_name: string;
        reason: string;
    }
    interface IRun extends IAccountingFixedAsset.IDocumentState {
        computed_at: string;
        asset_count: number;
        total: string;
        posted_amount: string;
        waiting_amount: string;
        lines: ILine[];
        left_out: ILeftOut[];
        changed_count: number;
        unmapped_count: number;
        waiting_rows: Array<{
            id: string;
            reason_code: string;
            reason_detail: string | null;
        }>;
        stale_assets: IAccountingFixedAsset.INamed[];
        next_run_id: string | null;
    }
    interface IDetail extends IAccountingVoucher.IDetail {
        run: IRun;
    }
    interface IReversed {
        next_run_id: string | null;
    }
}
