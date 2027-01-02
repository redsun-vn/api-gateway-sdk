import { IAccounting } from './accounting-common.type';
export declare namespace IAccountingAnalysisDimension {
    type Structure = 'list' | 'tree';
    type Level = 'required' | 'optional';
    interface IDimension {
        code: string;
        name: string;
        structure: Structure;
        has_schedule: boolean;
        is_own: boolean;
        is_fixed: boolean;
        item_count: number;
    }
    interface IItem {
        id: string;
        dimension_code: string;
        code: string | null;
        name: string;
        parent_id: string | null;
        level: number;
        start_date: string | null;
        end_date: string | null;
        project_status: 'active' | 'closed' | null;
        status: 'active' | 'inactive';
        is_used: boolean;
    }
    interface IAccount {
        id: string;
        account_code: string;
        name: string;
    }
    interface IRequirement {
        ledger_account_id: string;
        account_code: string;
        account_name: string;
        levels: Record<string, Level>;
    }
    interface IOverview {
        dimensions: IDimension[];
        items: IItem[];
        requirements: {
            accounts: IRequirement[];
        };
        choosable_accounts: IAccount[];
        editors: string[];
    }
    interface IOptionItem {
        code: string;
        name: string;
        level: number;
        parent_code: string | null;
        is_selectable: boolean;
    }
    interface IOptions {
        dimensions: Array<{
            code: string;
            name: string;
            structure: Structure;
            is_fixed: boolean;
            items: IOptionItem[];
        }>;
    }
    interface ICell {
        ledger_account_id: string;
        dimension_code: string;
        level: 'none' | Level;
    }
    interface ISave {
        action: 'add_dimension' | 'rename_dimension' | 'add_item' | 'update_item' | 'remove_item' | 'save_requirements';
        id?: string;
        code?: string;
        new_code?: string;
        name?: string;
        structure?: Structure;
        dimension_code?: string;
        parent_id?: string | null;
        start_date?: string | null;
        end_date?: string | null;
        project_status?: 'active' | 'closed';
        status?: 'active' | 'inactive';
        cells?: ICell[];
    }
    interface ISaved {
        id?: string;
        code?: string;
        changed?: number;
    }
    interface IRebuild {
        from: string;
        to?: string;
    }
    interface IRebuilt {
        periods: Array<{
            month: string;
            row_count: number;
            difference: string | null;
        }>;
    }
    interface IRebuildQuery extends IAccounting.IPageQuery {
        from?: string;
        to?: string;
    }
    interface IRebuildList extends IAccounting.IPage {
        rows: Array<{
            id: string;
            month: string;
            rebuilt_by: string;
            rebuilt_at: string;
            row_count: number;
            difference: string | null;
        }>;
    }
}
