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
        effective_from: string | null;
        certainty: string;
        source_refs: string[];
        queue_reason: string | null;
        lines: Array<{
            id: string;
            side: string;
            account: IAccount;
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
    interface IList {
        date: string;
        rules: IRule[];
    }
    interface IPropose {
        from_account_code: string;
        to_account_id: string;
        effective_from?: string;
        reason?: string | null;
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
