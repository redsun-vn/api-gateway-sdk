import { IAccounting } from './accounting-common.type';
export declare namespace IAccountingOpeningBalance {
    type EntryMode = 'simple' | 'advanced';
    interface ITemplateQuery extends IAccounting.IScopeQuery {
        entry_mode: EntryMode;
    }
    interface ITemplateSheet {
        name: string;
        columns: Array<{
            label: string;
            kind: 'text' | 'number' | 'date';
            required: boolean;
        }>;
        rows: Array<Array<string | number | null>>;
    }
    interface ITemplate {
        entry_mode: EntryMode;
        max_bytes: number;
        max_rows: number;
        sheets: ITemplateSheet[];
    }
    interface IImportQuery extends ITemplateQuery {
        apply?: '1';
        content_version?: string;
    }
    interface IRowError {
        sheet: string;
        row_no: number;
        column: string;
        reason: string;
    }
    interface IReplaced {
        sheet: string;
        row_no: number;
        label: string;
        old: string;
        new: string;
    }
    interface IImportCheck {
        entry_mode: EntryMode;
        accepted: number;
        empty_rows: number;
        error_count: number;
        errors: IRowError[];
        replaced_count: number;
        replaced: IReplaced[];
        unchecked_deposits: string[];
    }
    interface IImportResult extends IImportCheck {
        id?: string;
        voucher_no?: string;
        content_version?: number;
    }
    interface IOnLedger {
        voucher_id: string | null;
        ledger_start_date: string | null;
        accounts: Array<{
            account_code: string;
            debit: string;
            credit: string;
        }>;
    }
}
