import { IWarehouseDocument } from './iwarehouse-document.type';
export declare namespace IGoodsReceipt {
    type IAmount = IWarehouseDocument.IAmount;
    export interface IQuery extends IWarehouseDocument.IListQuery {
        supplier_id?: string;
        awaiting_price?: string;
        short?: string;
    }
    export interface ICreate {
        supplier_id: string;
        supplier_name?: string | null;
        warehouse_id: string;
        stock_location_id?: string | null;
        receipt_date: string;
        supplier_invoice_no?: string | null;
        note?: string | null;
        lines: Array<{
            variant_id: string;
            quantity: IAmount;
            unit_cost?: IAmount | null;
            expiry_date?: string | null;
        }>;
    }
    export interface IUpdate extends IWarehouseDocument.IReason {
        prices_only?: boolean;
        supplier_id?: string;
        supplier_name?: string | null;
        warehouse_id?: string;
        stock_location_id?: string | null;
        receipt_date?: string;
        supplier_invoice_no?: string | null;
        note?: string | null;
        lines: Array<{
            id?: string;
            variant_id?: string;
            quantity?: IAmount;
            unit_cost?: IAmount | null;
            expiry_date?: string | null;
        }>;
    }
    export interface IReceive extends IWarehouseDocument.ILateReason {
        lines?: Array<{
            id: string;
            received_quantity: IAmount;
            expiry_date?: string | null;
        }>;
    }
    export interface IChargeInput {
        charge_kind: 'freight' | 'handling' | 'duty' | 'other';
        partner_id?: string | null;
        partner_name?: string | null;
        amount: IAmount;
        allocation_basis: 'goodsValue' | 'baseQuantity' | 'singleLine';
        goods_receipt_line_id?: string | null;
        document_ref?: string | null;
    }
    export interface ISaveCharges extends IWarehouseDocument.IVersion {
        charges: IChargeInput[];
    }
    export interface IRow extends IWarehouseDocument.IHeader {
        supplier_id: string | null;
        supplier_name: string | null;
        supplier_invoice_no: string | null;
        warehouse_id: string;
        warehouse_name: string;
        branch_id: string;
        stock_location_id: string;
        receipt_date: string | null;
        note: string | null;
        total_amount?: string | null;
        unpriced_lines: number;
        is_short: boolean;
        total_quantity: string;
    }
    export interface IList extends IWarehouseDocument.IPage {
        items: IRow[];
    }
    export interface ILine extends IWarehouseDocument.ILine {
        quantity: string;
        received_quantity: string | null;
        unit_cost?: string | null;
        landed_unit_cost?: string | null;
        amount?: string | null;
        average_cost?: string | null;
        expiry_date: string | null;
        stock_lot_id: string | null;
    }
    export interface ICharge {
        id: string;
        charge_kind: string;
        partner_id: string | null;
        partner_name: string | null;
        amount: string;
        allocation_basis: string;
        goods_receipt_line_id: string | null;
        document_ref: string | null;
    }
    export interface ITransfer {
        id: string;
        code: string | null;
        state: string;
        dest_warehouse_name: string;
    }
    export interface IDetail extends IRow, IWarehouseDocument.IContext {
        location_name: string | null;
        confirmed_by: string | null;
        confirmed_at: string | null;
        received_by: string | null;
        received_at: string | null;
        canceled_by: string | null;
        canceled_at: string | null;
        is_period_adjustment: boolean | null;
        late_reason: string | null;
        lines: ILine[];
        charges?: ICharge[];
        transfers?: ITransfer[];
        transferred?: Array<{
            variant_id: string;
            quantity: string;
        }>;
    }
    export {};
}
