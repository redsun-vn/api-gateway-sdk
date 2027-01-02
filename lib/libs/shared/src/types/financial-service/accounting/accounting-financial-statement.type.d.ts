import { IAccounting } from './accounting-common.type';
export declare namespace IAccountingFinancialStatement {
    interface IPeriodQuery extends IAccounting.IScopeQuery {
        period_type?: string;
        period?: string;
    }
    interface IReportQuery extends IPeriodQuery {
        set?: string;
        snapshot?: string;
        method?: string;
        ytd?: string;
    }
    interface ISource {
        key: string;
        kind: 'live' | 'locked' | 'old';
        created_at: string | null;
    }
    interface IAccountRef {
        code: string;
        name: string;
        side: string | null;
        counterparts: string[];
    }
    interface ILine {
        line_no: number;
        code: string | null;
        label: string;
        level: number;
        kind: string;
        is_deduction: boolean;
        note_code: string | null;
        accounts: IAccountRef[];
        current: string | null;
        previous: string | null;
        year_to_date: string | null;
        previous_is_manual: boolean;
        drill: 'ledger' | 'breakdown' | 'formula' | 'none';
    }
    interface ICheck {
        code: 'balance' | 'profit' | 'cash' | 'methods_agree';
        state: 'passed' | 'failed' | 'not_ready';
        left: string | null;
        right: string | null;
        difference: string | null;
        reason: string | null;
    }
    interface IUnclassified {
        count: number;
        amount: string | null;
        by_default: number;
        by_hand: number;
    }
    interface IColumns {
        current: string;
        previous: string;
    }
    interface IHead {
        legal_entity_id: string;
        legal_name: string;
        address: string | null;
        tax_code: string | null;
        time_zone: string;
        ledger_state: 'not_enabled' | 'trial' | 'official';
        regime_code: string;
        report_code: string;
        form_code: string;
        form_note: string;
        name: string;
        money_unit: string;
        columns: IColumns;
        signers: Array<{
            title: string;
            name: string | null;
        }>;
        period_type: string;
        period: string;
        from: string;
        to: string;
        period_state: string;
        opened_on: string;
        internal_use: boolean;
    }
    interface IReport {
        state: 'not_enabled' | 'template_missing' | 'ready';
        head: IHead | null;
        source: ISource | null;
        sources: ISource[];
        method: string | null;
        lines: ILine[];
        checks: ICheck[];
        unclassified: IUnclassified | null;
        has_reversal_of_earlier_period: boolean;
        hidden_accounts: string[];
        salary_viewers: string[];
        can: {
            drill: boolean;
            export: boolean;
        };
    }
    interface IBreakdown {
        code: string;
        label: string;
        column: string;
        total: string | null;
        kind: 'accounts' | 'parties' | 'formula' | 'cash_entries';
        rows: IBreakdownRow[];
    }
    interface IBreakdownQuery extends IReportQuery {
        column?: string;
    }
    interface IBreakdownRow {
        key: string;
        code: string | null;
        label: string | null;
        amount: string | null;
        amount_hidden: boolean;
        is_group: boolean;
        sign: number | null;
        account_code: string | null;
        partner_uuid: string | null;
        journal_entry_id: string | null;
        posting_date: string | null;
        non_cash: boolean;
        is_reversed_pair?: boolean;
        items: Array<{
            journal_entry_id: string;
            document_no: string | null;
            posting_date: string;
            part: string;
            amount: string;
        }>;
    }
}
