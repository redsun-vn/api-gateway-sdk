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
        settings_to_review: string[];
    }
    interface IRegimePreview extends IComparison {
        balances: Array<{
            account_code: string;
            name: string;
            balance: string;
            to_account_codes: string[];
            note: string | null;
            order_no: number;
        }>;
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
    interface ISubstitution {
        id: string;
        request_no: string;
        regime_id: string;
        rule_code: string;
        from_account_code: string;
        to_account_id: string;
        effective_from: string;
        reason: string | null;
        status: string;
        proposed_by: string;
        proposed_at: string;
        decided_by: string | null;
        decided_at: string | null;
        decision_note: string | null;
        to_account_code?: string | null;
        to_account_name?: string | null;
    }
    interface IRuleAccount {
        fixed?: string;
        lookup?: {
            by: string;
            map: Record<string, string>;
        };
        from_item?: {
            ref: string;
            allowed: string[];
        };
        table?: {
            by: string[];
            name: string;
        };
        from_setup?: {
            ref: string;
            allowed: string[];
        };
    }
    interface IRule {
        rule_code: string;
        business_type: string;
        when: string | null;
        status: string;
        enabled: boolean;
        effective_from: string | null;
        certainty: string;
        source_refs: string[];
        queue_reason: string | null;
        lines: Array<{
            id: string;
            side: string;
            account: IRuleAccount;
            description: string | null;
            when: string | null;
        }>;
        accounts: {
            codes: string[];
            prefixes: string[];
        };
        pending: ISubstitution | null;
        substitutions: ISubstitution[];
    }
    interface IRuleList {
        date: string;
        rules: IRule[];
    }
    interface IRulePropose {
        from_account_code: string;
        to_account_id: string;
        effective_from?: string;
        reason?: string | null;
    }
    interface IRuleProposed extends ISubstitution, IAccounting.IApprovers {
    }
    interface IRuleConfirm extends IAccounting.INote {
        enabled?: boolean;
    }
    interface IRuleConfirmed {
        posted: number;
        still_waiting: number;
    }
}
