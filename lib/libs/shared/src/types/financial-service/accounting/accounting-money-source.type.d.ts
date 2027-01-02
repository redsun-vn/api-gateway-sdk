import { IAccounting } from './accounting-common.type';
export declare namespace IAccountingMoneySource {
    interface IQuery extends IAccounting.IPageQuery {
        search?: string;
        kind?: string;
        branch_id?: string;
        status?: string;
        keeper?: string;
        ledger_account_id?: string;
    }
    interface IOptionQuery extends IAccounting.IScopeQuery {
        branch_id?: string;
        with_inactive?: string;
    }
    interface IOption {
        id: string;
        code: string;
        name: string;
        type: string;
        branch_id: string | null;
        is_till: boolean;
        active: boolean;
        currency?: string;
        keeper_ids: string[];
        kept_by_me: boolean;
    }
    interface ICreate {
        type: 'cash' | 'bank';
        name: string;
        code?: string | null;
        branch_id?: string | null;
        is_till?: boolean;
        till_register_id?: string | null;
        bank_account_id?: string | null;
        unlinked_account_number?: string | null;
        bank_name?: string | null;
        currency?: string | null;
        ledger_account_id?: string | null;
        description?: string | null;
        active?: boolean;
        keeper_ids?: string[];
        first_declaration?: boolean;
    }
    interface IUpdate extends Partial<ICreate> {
        row_version?: number;
    }
    interface IChangeKeepers {
        keeper_ids: string[];
        reason?: string | null;
        first_declaration?: boolean;
    }
    interface IKeeperOutcome {
        status: string;
        change_id: string | null;
        document_no: string | null;
        without_confirm_key: string[];
    }
    interface ISaved {
        id: string;
        keepers: IKeeperOutcome | null;
    }
    interface IRow {
        id: string;
        legal_entity_id: string;
        code: string;
        name: string;
        type: string;
        branch_id: string | null;
        is_till: boolean;
        till_register_id: string | null;
        bank_account_id: string | null;
        unlinked_account_number: string | null;
        is_linked: boolean;
        ledger_account_id: string | null;
        account_code: string | null;
        account_name: string | null;
        currency: string;
        bank_name?: string | null;
        foreign_balance?: string | null;
        description: string | null;
        active: boolean;
        row_version: number;
        keeper_ids: string[];
        keeper_change_pending: boolean;
        ledger_balance: string | null;
        balance_hidden: string | null;
    }
    interface IList extends IAccounting.IPage {
        rows: IRow[];
        ledger_state: string;
        without_keeper: number;
    }
    interface IKeeperChange extends IAccounting.IApprovers {
        id: string;
        document_no: string;
        previous_staff_ids: string[];
        proposed_staff_ids: string[];
        reason: string | null;
        requested_by: string;
        requested_at: string;
        can_decide: boolean;
        can_withdraw: boolean;
    }
    interface IDetail extends IRow {
        ledger_state: string;
        use: {
            vouchers: number;
            open_vouchers: number;
            has_entries: boolean;
        };
        keeper_change: IKeeperChange | null;
        history: IAccounting.IChangeRow[];
    }
}
