import { IAccounting } from './accounting-common.type';
import { IAccountingCostSource } from './accounting-cost-report.type';
export declare namespace IAccountingCostExport {
    interface IQuery extends IAccounting.IPageQuery {
        period?: string;
        kind?: string;
        status?: string;
    }
    interface ICreate {
        statement_id: string;
        export_kind: string;
    }
    interface IRun {
        id: string;
        document_no: string;
        period_code: string;
        statement: IAccountingCostSource;
        export_kind: string;
        file_format: string;
        status: string;
        is_expired: boolean;
        failure_reason: string | null;
        row_count: number | null;
        neutralized_cell_count: number | null;
        requested_by: string;
        requested_at: string;
        valid_until: string | null;
        download_count: number;
        file_hash: string | null;
        amounts_hidden: boolean;
        can_download: boolean;
    }
    interface IList extends IAccounting.IPage {
        rows: IRun[];
        building: {
            id: string;
            document_no: string;
        } | null;
        unofficial: boolean;
        kept_days: number;
        actions: {
            create: boolean;
            download: boolean;
        };
        creator_ids: string[];
        salary_viewer_ids: string[];
    }
    interface IFileLink extends IAccounting.IAttachmentLink {
        file_hash: string;
    }
    interface ILogRow {
        id: string;
        action: string;
        outcome: string;
        deny_reason_code: string | null;
        actor_id: string | null;
        occurred_at: string;
    }
    interface ILog {
        document_no: string;
        rows: ILogRow[];
    }
}
