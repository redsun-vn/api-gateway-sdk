import { IAccounting } from './accounting-common.type';
import { IAccountingBook } from './accounting-book.type';
export declare namespace IAccountingLedgerBook {
    interface IQuery extends IAccounting.IPageQuery {
        from?: string;
        to?: string;
        account?: string;
        money_source?: string;
        party?: string;
        branch_id?: string;
        hide_reversed?: string;
        search?: string;
        part?: string;
    }
    interface IColumn {
        code: string;
        label: string;
        short_label: string | null;
        kind: string;
        on_screen: boolean;
    }
    interface ITemplate {
        book_code: string;
        form_code: string;
        form_note: string;
        name: string;
        money_unit: string;
        columns: IColumn[];
        opening_label: string;
        movement_label: string;
        closing_label: string;
        signers: ISigner[];
    }
    interface ISigner {
        title: string;
        name: string | null;
    }
    interface ICatalog {
        legal_entity_id: string;
        ledger_state: 'not_enabled' | 'trial' | 'official';
        regime_code: string | null;
        books: Array<ITemplate & {
            can_export: boolean;
        }>;
        background_from: number;
    }
    interface IMonth {
        period_id: string;
        period_code: string;
        name: string | null;
        state: string;
        reopened: boolean;
    }
    interface IHead {
        legal_entity_id: string;
        legal_name: string;
        address: string | null;
        tax_code: string | null;
        time_zone: string;
        ledger_state: 'not_enabled' | 'trial' | 'official';
        template: ITemplate;
        from: string;
        to: string;
        months: IMonth[];
        opened_on: string;
        hide_reversed: boolean;
        partial: boolean;
    }
    interface IUnposted {
        voucher_id: string;
        voucher_no: string;
        type: string;
        source_kind?: string;
        posting_date: string;
        amount: string | null;
    }
    interface IPart extends IAccountingBook.IBalances {
        key: string;
        kind: string;
        code: string | null;
        name: string | null;
        account_code: string | null;
        account_number: string | null;
        branch_id: string | null;
        row_count: number;
        unposted: IUnposted[];
        foreign?: IAccounting.IForeignBalances[] | null;
    }
    interface IRow extends IAccounting.IMoney, IAccounting.IForeign {
        id: string;
        journal_entry_id: string;
        entry_no: string;
        posting_date: string;
        document_date: string;
        document_no: string | null;
        source_kind: string;
        source_id: string;
        voucher_type: string | null;
        can_open_source: boolean;
        description: string | null;
        account_code: string;
        counterparts: string[];
        receipt_no: string | null;
        payment_no: string | null;
        balance: IAccounting.IMoney | null;
        branch_id: string | null;
        partner_uuid: string | null;
        amount_hidden: boolean;
        is_payroll_group: boolean;
        reverses_document_no: string | null;
        late_to_closed_period: boolean;
        original_period: string | null;
        prior_year_correction: boolean;
    }
    interface IBook extends IAccounting.IPage {
        head: IHead;
        parts: IPart[];
        part_total: number;
        book_total: number;
        part: string | null;
        rows: IRow[];
        has_running_balance: boolean;
        filtered_total: IAccounting.IMoney | null;
        hidden_reason: string | null;
        salary_viewers: string[];
        can: {
            export: boolean;
        };
    }
    interface IPrint {
        head: IHead;
        parts: Array<IPart & {
            rows: IRow[];
            has_running_balance: boolean;
        }>;
        hidden_reason: string | null;
        salary_viewers: string[];
    }
    interface IExport {
        id: string;
        legal_entity_id: string;
        book_code: string;
        title: string;
        status: string;
        row_count: number | null;
        file_name: string | null;
        failed_reason: string | null;
        requested_by: string;
        requested_at: string;
        finished_at: string | null;
    }
    interface IExportList extends IAccounting.IPage {
        rows: IExport[];
    }
    interface ITrialQuery extends IAccountingBook.ITrialQuery {
        level?: string;
    }
    interface ITrialForm {
        form_code: string;
        form_note: string;
        name: string;
        money_unit: string;
        signers: ISigner[];
    }
    interface ITrialPrint {
        header: IAccounting.IExportHeader;
        address: string | null;
        form: ITrialForm;
        hide_reversed: boolean;
        trial: IAccountingBook.ITrial;
    }
}
