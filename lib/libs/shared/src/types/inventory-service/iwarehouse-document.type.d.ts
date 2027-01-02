export declare namespace IWarehouseDocument {
    interface ICaller {
        shop_id: string;
        staff_id: string;
        permissions: string[];
    }
    type IAmount = string | number;
    interface IListQuery {
        state?: string;
        branch_ids?: string;
        warehouse_ids?: string;
        from?: string;
        to?: string;
        mine?: string;
        posting_state?: 'waiting' | 'posted' | 'not_recorded';
        search?: string;
        sort?: string;
        order?: 'asc' | 'desc';
        page?: string;
        page_size?: string;
    }
    interface IPage {
        total: number;
        page: number;
        page_size: number;
        tabs: Array<{
            state: string;
            count: number;
        }>;
    }
    interface IVersion {
        version?: number;
    }
    interface IReason extends IVersion {
        reason?: string | null;
    }
    interface ILateReason extends IVersion {
        late_reason?: string | null;
    }
    interface IBooks {
        legal_entity_id: string;
        legal_name: string | null;
        tax_code: string | null;
        ledger_state: 'not_enabled' | 'trial' | 'official';
        ledger_start_date: string | null;
        period_locked: boolean;
        period_name: string | null;
        posts_internal_use?: boolean;
    }
    interface IHistoryEntry {
        id: string;
        action: string;
        actor_id: string;
        details?: any;
        reason?: string | null;
        created_at: string;
    }
    interface IMovement {
        id: string;
        moved_at: string;
        variant_id: string;
        quantity: string;
        from_location: string | null;
        to_location: string | null;
        picking_name: string | null;
        staff_id: string | null;
    }
    interface IContext {
        books: IBooks | null;
        history: IHistoryEntry[];
        movements?: IMovement[];
    }
    interface IApproval {
        approvers: string[];
        is_sole_approver: boolean;
    }
    interface ISubmit extends IVersion {
        apply?: boolean;
    }
    interface IHeader {
        id: string;
        code: string | null;
        state: string;
        version: number;
        staff_id: string | null;
        total_line: number | null;
        created_at: string;
        updated_at: string;
    }
    interface ILine {
        id: string;
        product_id: string;
        variant_id: string;
        uom_uom_id: string;
        item_code: string | null;
        item_name: string | null;
        uom_name: string | null;
        barcode: string | null;
    }
    interface IDeleted {
        id: string;
    }
    interface IStockQuery {
        warehouse_id: string;
        stock_location_id?: string;
        variant_ids: string;
    }
    interface IItemStock {
        variant_id: string;
        inventory_quantity: string;
        available_quantity: string;
        average_cost?: string;
        lots: Array<{
            id: string;
            name: string;
            quantity: string;
            expired_at: string | null;
        }>;
    }
    interface IInternalUseQuery {
        warehouse_id: string;
        date?: string;
    }
    interface IInternalUse {
        is_possible: boolean;
    }
    interface INumberPattern {
        pattern: string;
        reset_period: 'yearly' | 'monthly' | 'never';
        branch_id?: string | null;
        branch_code?: string | null;
    }
    interface INumberRule extends INumberPattern {
        document_type: string;
        name: string;
        default_pattern: string;
        is_default: boolean;
        next_number: string;
    }
    interface INumberPreview {
        numbers: string[];
        problems: string[];
    }
    interface INumberBranchQuery {
        branch_id: string;
    }
    interface INumberHistory {
        items: Array<IHistoryEntry & {
            document_id: string;
        }>;
    }
}
