import { IAccounting } from './accounting-common.type';
export declare namespace IAccountingLedgerExport {
    interface IQuery extends IAccounting.IPageQuery {
        tab?: string;
        data_kind?: string;
        period_code?: string;
        status?: string;
        search?: string;
        run_id?: string;
    }
    interface ICreate {
        data_kind: string;
        template_code: string;
        period_code: string;
    }
    interface ICreateTax {
        data_kind: string;
        period_code: string;
    }
    interface IRun {
        id: string;
        run_code: string;
        legal_entity_id: string;
        data_kind: string;
        template_code: string | null;
        template_name: string | null;
        period_code: string;
        period_kind: string;
        start_date: string;
        end_date: string;
        period_state: string;
        ledger_state: string;
        status: string;
        attempt: number;
        failed_reason: string | null;
        row_count: number | null;
        file_name: string | null;
        file_hash: string | null;
        hash_hidden: boolean;
        can_download: boolean;
        lock_reason: string | null;
        requested_by: string;
        requested_at: string;
        download_count: number;
    }
    interface ITemplate {
        code: string;
        name: string;
        data_kinds: string[];
    }
    interface IList extends IAccounting.IPage {
        rows: IRun[];
        ledger_state: string;
        can_create?: boolean;
        templates: ITemplate[];
    }
    interface IFileLink extends IAccounting.IAttachmentLink {
        file_hash: string;
    }
    interface ILogRow {
        id: string;
        action: string;
        reason_code: string | null;
        staff_id: string;
        ip_address: string | null;
        occurred_at: string;
    }
    interface ILog {
        run_code: string;
        rows: ILogRow[];
    }
}
