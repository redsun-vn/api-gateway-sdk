import { IAccounting } from './accounting-common.type';
export declare namespace IAccountingDepartmentCostMapping {
    type ICostType = string | null;
    interface IQuery extends IAccounting.IScopeQuery {
        s?: string;
        cost_type?: string;
        unset?: string;
    }
    interface IAccount {
        account_code: string;
        name: string;
    }
    interface ICostTypeOption {
        code: string;
        has_rule: boolean;
        payroll_account: IAccount | null;
        depreciation_account: IAccount | null;
    }
    interface IRow {
        department_id: string;
        department_name: string;
        parent_path: string | null;
        active: boolean;
        mapping_id: string | null;
        cost_type: ICostType;
        effective_from: string | null;
        payroll_account: IAccount | null;
        depreciation_account: IAccount | null;
        has_waiting_rows: boolean;
    }
    interface IList {
        legal_entity_id: string;
        rows: IRow[];
        default_cost_type: ICostType;
        default_mapping_id: string | null;
        unset_count: number;
        suggested_effective_from: string | null;
        cost_types: ICostTypeOption[];
    }
    interface ISave {
        cost_type: ICostType;
        effective_from: string;
        mapping_id: string | null;
    }
    interface ISaveDefault {
        cost_type: ICostType;
        mapping_id: string | null;
    }
    interface ISaveMany {
        rows: Array<ISave & {
            department_id: string;
        }>;
        default?: ISaveDefault;
    }
    interface ISaved {
        saved: number;
    }
    interface IHistoryRow {
        id: string;
        cost_type_before: ICostType;
        cost_type: ICostType;
        effective_from: string | null;
        changed_by: string;
        changed_at: string;
    }
    interface IHistory {
        rows: IHistoryRow[];
    }
}
