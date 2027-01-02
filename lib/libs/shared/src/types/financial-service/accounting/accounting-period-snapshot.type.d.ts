import { IAccountingPeriodClose } from './accounting-period-close.type';
export declare namespace IAccountingPeriodSnapshot {
    interface ITrialRow {
        account_code: string;
        account_name: string;
        level: number;
        opening_debit: string | null;
        opening_credit: string | null;
        debit: string | null;
        credit: string | null;
        closing_debit: string | null;
        closing_credit: string | null;
        amount_hidden: boolean;
    }
    interface IStatementRow {
        line_code: string | null;
        label: string;
        level: number;
        kind: string;
        is_deduction: boolean;
        amount: string | null;
    }
    interface IReport {
        report_code: string;
        form_code: string;
        name: string;
        money_unit: string;
        trial_rows: ITrialRow[];
        lines: IStatementRow[];
    }
    interface IDetail extends Omit<IAccountingPeriodClose.ISnapshot, 'reports'> {
        period_id: string;
        from: string;
        to: string;
        reports: IReport[];
    }
}
