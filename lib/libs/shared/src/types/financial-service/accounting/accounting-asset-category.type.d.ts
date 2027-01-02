import { IAccounting } from './accounting-common.type';
export declare namespace IAccountingAssetCategory {
    interface IQuery extends IAccounting.IScopeQuery {
        s?: string;
        class?: string;
        active?: string;
    }
    interface IAccount {
        account_code: string;
        name: string;
    }
    interface IRegulationGroup {
        code: string;
        name: string;
        min_months: number;
        max_months: number;
        suggested_months: number;
    }
    interface ISuggestion {
        asset_class: string;
        cost_account: IAccount | null;
        depreciation_account: IAccount | null;
    }
    interface IRow {
        id: string;
        legal_entity_id: string;
        code: string;
        name: string;
        asset_class: string;
        regulation_group: string | null;
        regulation_group_name: string | null;
        min_months: number | null;
        max_months: number | null;
        default_months: number;
        months_out_of_frame: boolean;
        cost_account: IAccount;
        depreciation_account: IAccount;
        active: boolean;
        note: string | null;
        asset_count: number;
    }
    interface IList {
        legal_entity_id: string;
        rows: IRow[];
        regime_missing: boolean;
        regulation_groups: IRegulationGroup[];
        suggestions: ISuggestion[];
    }
    interface IOption {
        id: string;
        code: string;
        name: string;
        active: boolean;
        default_months: number;
        min_months: number | null;
        max_months: number | null;
    }
    interface IOptions {
        rows: IOption[];
    }
    interface ICreate {
        code: string;
        name: string;
        asset_class: string;
        regulation_group?: string | null;
        default_months: number;
        cost_account_code: string;
        depreciation_account_code: string;
        active?: boolean;
        note?: string | null;
    }
    type IUpdate = Partial<ICreate>;
}
