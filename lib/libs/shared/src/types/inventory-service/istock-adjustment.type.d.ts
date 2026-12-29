import { IWarehouseDocument } from './iwarehouse-document.type';
export declare namespace IStockAdjustment {
    type IAmount = IWarehouseDocument.IAmount;
    export interface IQuery extends IWarehouseDocument.IListQuery {
        types?: string;
        awaiting_me?: string;
    }
    export interface ISave extends IWarehouseDocument.IVersion {
        warehouse_id: string;
        stock_location_id?: string | null;
        date?: string | null;
        reason_text?: string | null;
        lines: Array<{
            variant_id: string;
            quantity: IAmount;
            unit_price?: IAmount | null;
            lot_name?: string | null;
        }>;
    }
    export interface ISaveDiscrepancy extends IWarehouseDocument.IVersion {
        date?: string | null;
        reason_code: 'transit_loss' | 'transit_damage' | 'wrong_count' | 'other';
        reason_text?: string | null;
        lines: Array<{
            transfer_line_id: string;
            received_quantity: IAmount;
            lost_quantity: IAmount;
        }>;
    }
    export interface IUpdate extends IWarehouseDocument.IVersion {
        transfer_id?: string;
        warehouse_id?: string;
        stock_location_id?: string | null;
        date?: string | null;
        reason_code?: string;
        reason_text?: string | null;
        lines: Array<{
            variant_id?: string;
            quantity?: IAmount;
            unit_price?: IAmount | null;
            lot_name?: string | null;
            transfer_line_id?: string;
            received_quantity?: IAmount;
            lost_quantity?: IAmount;
        }>;
    }
    export interface IRow extends IWarehouseDocument.IHeader {
        type: string;
        warehouse_id: string;
        warehouse_name: string;
        branch_id: string;
        stock_location_id: string | null;
        date: string | null;
        reason_code: string | null;
        reason_text: string | null;
        total_value?: string | null;
        self_approved: boolean | null;
        transfer_id: string | null;
        transfer_code: string | null;
        total_quantity: string;
    }
    export interface IList extends IWarehouseDocument.IPage {
        items: IRow[];
    }
    export interface ILine extends IWarehouseDocument.ILine {
        line_no: number | null;
        lot_name: string | null;
        line_effect: string;
        quantity: string;
        unit_price?: string | null;
        line_value?: string | null;
        reference_line_id: string | null;
    }
    export interface IShortage extends IWarehouseDocument.ILine {
        remaining: string;
        unit_cost?: string | null;
    }
    export interface IDetail extends IRow, IWarehouseDocument.IContext, IWarehouseDocument.IApproval {
        location_name: string | null;
        src_warehouse_name: string | null;
        submitted_by: string | null;
        submitted_at: string | null;
        approver_staff_id: string | null;
        approved_at: string | null;
        rejected_reason: string | null;
        posted_by: string | null;
        posted_at: string | null;
        canceled_by: string | null;
        canceled_at: string | null;
        under_approval_limit: boolean | null;
        lines: ILine[];
        shortages: IShortage[];
    }
    export interface IImportQuery {
        warehouse_id: string;
    }
    export interface IImport {
        id: string;
        warehouse_id: string;
        warehouse_name: string;
        branch_id: string;
        file_name: string;
        state: 'valid' | 'invalid' | 'applied' | 'canceled';
        rows: Array<{
            row_no: number;
            item_code: string;
            item_name?: string | null;
            lot_name?: string | null;
            uom_name?: string | null;
            quantity: string;
            unit_price?: string | null;
            variant_id: string | null;
        }>;
        errors: Array<{
            row_no: number;
            message: string;
        }>;
        adjustment_id: string | null;
        adjustment_code: string | null;
        uploaded_by: string;
        created_at: string;
    }
    export {};
}
