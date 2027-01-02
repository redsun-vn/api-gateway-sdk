import { IWarehouseDocument } from './iwarehouse-document.type';
export declare namespace IStocktake {
    interface IQuery extends IWarehouseDocument.IListQuery {
        has_difference?: string;
        unhandled?: string;
    }
    interface ISave extends IWarehouseDocument.IVersion {
        name: string;
        warehouse_id: string;
        stock_location_id?: string | null;
        date?: string | null;
        scope?: 'all' | 'selected';
        scope_variant_ids?: string[];
        note?: string | null;
    }
    interface ISaveLines {
        lines: Array<{
            id?: string;
            variant_id?: string;
            quantity?: IWarehouseDocument.IAmount | null;
            reason_code?: string | null;
            reason_text?: string | null;
        }>;
    }
    interface ICountByBarcode {
        barcode: string;
        add?: boolean;
    }
    interface IRow extends IWarehouseDocument.IHeader {
        name: string;
        type: string;
        warehouse_id: string;
        warehouse_name: string;
        branch_id: string;
        stock_location_id: string;
        date: string | null;
        scope: string;
        note: string | null;
        counted_lines: number;
        different_lines: number;
        unreasoned_lines?: number;
        surplus_value?: string;
        shortage_value?: string;
        completed_by: string | null;
        completed_at: string | null;
    }
    interface IList extends IWarehouseDocument.IPage {
        items: IRow[];
    }
    interface ILine extends IWarehouseDocument.ILine {
        line_no: number | null;
        inventory_quantity: string;
        quantity: string | null;
        different_quantity: string | null;
        reason_code?: string | null;
        reason_text: string | null;
        is_added: boolean;
        counted_by: string | null;
        counted_at: string | null;
        unit_cost?: string | null;
        posted_value_amount?: string | null;
    }
    interface ICounted {
        version: number;
        total_line: number;
        lines: ILine[];
    }
    interface IDetail extends IRow, IWarehouseDocument.IContext {
        location_name: string | null;
        scope_variant_ids: string[];
        scope_items: Array<{
            variant_id: string;
            code: string;
            name: string;
            uom_name: string;
        }>;
        is_period_adjustment: boolean | null;
        late_reason: string | null;
        lines: ILine[];
    }
}
