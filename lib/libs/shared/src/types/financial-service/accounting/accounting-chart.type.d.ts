import { IAccounting } from './accounting-common.type';
export declare namespace IAccountingChart {
    interface IDateQuery extends IAccounting.IScopeQuery {
        date?: string;
    }
    interface IAccount {
        id: string;
        account_code: string;
        name: string;
        level: number;
        parent_id: string | null;
        balance_nature: string;
        is_postable: boolean;
        tracks_partner: boolean;
        requires_money_source: boolean;
        sub_details: Record<string, any>;
        cash_flow_details: string[];
        non_negative: {
            detail: string | null;
            values?: string[] | null;
            labels: Record<string, string>;
        } | null;
        retired_from: string | null;
    }
    interface IAccountRow extends IAccount {
        is_custom: boolean;
        account_type: string | null;
        has_entries: boolean;
    }
    interface IList {
        date: string;
        regime: {
            id: string;
            regime_code: string;
            version: string;
            name: string;
        };
        accounts: IAccountRow[];
    }
    interface IOption {
        id: string;
        account_code: string;
        name: string;
        parent_id: string | null;
        is_postable: boolean;
        state: string;
        tracks_partner: boolean;
        requires_money_source: boolean;
        requires_department: boolean;
        cash_flow_details: string[];
        holds_deposits: boolean;
    }
    interface ILegalEntityOption {
        id: string;
        name: string;
        is_default: boolean;
        ledger_state: string;
        ledger_start_date: string | null;
        manual_number_types: string[];
        branch_ids: string[];
        has_simple_books?: boolean;
        payable_sources?: Array<{
            source: string;
            effective_from: string;
        }>;
    }
    interface IMoneySourceOption {
        id: string;
        name: string;
        type: string;
    }
    interface ICreate {
        parent_id: string;
        account_code: string;
        name: string;
    }
    interface IUpdate {
        name?: string;
        is_postable?: boolean;
        retired_from?: string | null;
        reason?: string;
    }
    interface IRegime {
        id: string;
        country_code: string;
        regime_code: string;
        version: string;
        name: string;
        effective_from: string;
    }
    interface IRegimeChangeSave {
        regime_id: string;
        effective_from: string;
    }
    interface IComparison {
        added: string[];
        renamed: Array<{
            account_code: string;
            before: string;
            after: string;
        }>;
        retired: string[];
        moved: Array<{
            from: string;
            to: string[];
            note: string | null;
        }>;
        reused: string[];
        names: Record<string, {
            before: string | null;
            after: string | null;
        }>;
        settings_to_review: string[];
    }
    interface IRegimePreview extends IComparison {
        balances: Array<{
            account_code: string;
            name: string;
            balance: string | null;
            to_account_codes: string[] | null;
            note: string | null;
            order_no: number | null;
        }>;
        figures_hidden: boolean;
    }
    interface IRegimeChangeSaved {
        id: string;
        preview: IRegimePreview;
    }
    interface IRegimeChangeApplied {
        comparison: IComparison;
        voucher_id: string | null;
        to_split: string[];
    }
    interface IRegimeChange {
        id: string;
        from_regime_id: string;
        to_regime_id: string;
        effective_from: string;
        status: string;
        voucher_id: string | null;
        to_split: string[];
        created_by: string;
        created_at: string;
        closed_by: string | null;
        closed_at: string | null;
        to_regime: IRegime;
        from_regime: IRegime;
        voucher: {
            id: string;
            voucher_no: string;
            status: string;
        } | null;
    }
    interface IRegimeChanges {
        current: {
            regime: IRegime;
            since: string;
        } | null;
        targets: IRegime[];
        changes: IRegimeChange[];
        preview: IRegimePreview | null;
    }
}
