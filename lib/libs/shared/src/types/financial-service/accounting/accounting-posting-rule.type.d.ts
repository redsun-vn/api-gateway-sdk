import { IAccounting } from './accounting-common.type';
export declare namespace IAccountingPostingRule {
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
    interface IAccount {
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
        enabled_from: string | null;
        waiting: number;
        effective_from: string | null;
        certainty: string;
        source_refs: string[];
        queue_reason: string | null;
        test_cases: string[];
        lines: Array<{
            id: string;
            side: string;
            account: IAccount;
            description: string | null;
            when: string | null;
            amount: string;
            dimensions: string[];
            sub_detail: Record<string, string | boolean> | null;
            codes: string[];
            prefixes: string[];
        }>;
        accounts: {
            codes: string[];
            prefixes: string[];
        };
        pending: ISubstitution | null;
        substitutions: ISubstitution[];
        propagation?: IPropagationRow[];
        decided_by?: string | null;
        decided_at?: string | null;
    }
    interface IPropagationRow {
        id: string;
        applies_to_all: boolean;
        dimension_code: string;
        dimension_name: string;
        ledger_account_id: string | null;
        account_code: string | null;
        category_card_id: string | null;
        category_name: string | null;
        item_code: string | null;
        item_name: string | null;
        expression: string | null;
    }
    interface IList {
        date: string;
        dimensions?: Array<{
            code: string;
            name: string;
            default_expression: string | null;
            items: Array<{
                code: string;
                name: string;
            }>;
        }>;
        dimension_accounts?: Array<{
            id: string;
            account_code: string;
            name: string;
        }>;
        regime: {
            id: string;
            regime_code: string;
            version: string;
            name: string;
        };
        second_person: boolean;
        rules: IRule[];
    }
    interface IHistoryQuery extends IAccounting.IPageQuery {
        record_id?: string;
        actor_id?: string;
        from?: string;
        to?: string;
    }
    interface IPropose {
        from_account_code: string;
        to_account_id: string;
        effective_from?: string;
        reason?: string | null;
    }
    interface IPropagate {
        propagation: {
            id?: string;
            remove?: boolean;
            applies_to_all?: boolean;
            dimension_code?: string;
            ledger_account_id?: string | null;
            category_card_id?: string | null;
            item_code?: string | null;
            expression?: string | null;
        };
    }
    interface IProposed extends ISubstitution, IAccounting.IApprovers {
    }
    interface IConfirm extends IAccounting.INote {
        enabled?: boolean;
    }
    interface IConfirmed {
        posted: number;
        still_waiting: number;
    }
}
