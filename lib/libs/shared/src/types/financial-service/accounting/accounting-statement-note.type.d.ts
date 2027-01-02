import { IAccountingFinancialStatement } from './accounting-financial-statement.type';
export declare namespace IAccountingStatementNote {
    interface ICell {
        amount: string | null;
        amount_hidden: boolean;
        accounts: IAccountingFinancialStatement.IAccountRef[];
    }
    interface ITable {
        columns: string[];
        rows: Array<{
            label: string;
            level: number;
            kind: string;
            cells: ICell[];
        }>;
    }
    interface ISection {
        code: string;
        part: string;
        number: string;
        title: string;
        kind: string;
        required: boolean;
        may_be_not_applicable: boolean;
        state: 'missing' | 'filled' | 'prefilled' | 'not_applicable' | 'empty' | null;
        text: string | null;
        prefilled_from: string | null;
        guide: string | null;
        table: ITable | null;
        referenced_by: Array<{
            report_code: string;
            code: string;
            label: string;
        }>;
        row_version: number;
        updated_by: string | null;
        updated_at: string | null;
    }
    interface INotes {
        state: 'not_enabled' | 'template_missing' | 'ready';
        head: IAccountingFinancialStatement.IHead | null;
        source: IAccountingFinancialStatement.ISource | null;
        set_id: string | null;
        parts: Array<{
            code: string;
            title: string;
            missing: number;
        }>;
        sections: ISection[];
        missing: number;
        can_edit: boolean;
        prior_year: {
            set_id: string;
            period: string;
            empty_sections: number;
        } | null;
        has_hidden_cells: boolean;
        salary_viewers: string[];
    }
    interface ISave {
        text?: string | null;
        not_applicable?: boolean;
        row_version: number;
    }
    interface ISaved {
        code: string;
        row_version: number;
        missing: number;
    }
    interface ICopied {
        count: number;
        period: string;
    }
    interface ICellQuery extends IAccountingFinancialStatement.IReportQuery {
        row: string;
        column_no: string;
    }
}
