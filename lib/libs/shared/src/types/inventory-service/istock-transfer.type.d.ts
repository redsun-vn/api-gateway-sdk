import { IWarehouseDocument } from './iwarehouse-document.type';
export declare namespace IStockTransfer {
    interface IQuery extends IWarehouseDocument.IListQuery {
        src_warehouse_ids?: string;
        dest_warehouse_ids?: string;
        awaiting_receipt?: string;
        short?: string;
        same_person?: string;
    }
    interface ISave extends IWarehouseDocument.IVersion {
        src_warehouse_id: string;
        src_location_id?: string | null;
        dest_warehouse_id: string;
        dest_location_id?: string | null;
        transfer_date: string;
        expected_date?: string | null;
        note?: string | null;
        source_receipt_id?: string | null;
        lines: Array<{
            variant_id: string;
            quantity: IWarehouseDocument.IAmount;
        }>;
    }
    interface IMove extends IWarehouseDocument.IVersion {
        lines?: Array<{
            id: string;
            quantity: IWarehouseDocument.IAmount;
        }>;
    }
    interface IRow extends IWarehouseDocument.IHeader {
        src_warehouse_id: string;
        src_warehouse_name: string;
        src_branch_id: string;
        src_location_id: string;
        dest_warehouse_id: string;
        dest_warehouse_name: string;
        dest_branch_id: string;
        dest_location_id: string;
        transfer_date: string | null;
        expected_date: string | null;
        note: string | null;
        is_short: boolean;
        is_same_person: boolean;
        total_quantity: string;
    }
    interface IList extends IWarehouseDocument.IPage {
        items: IRow[];
    }
    interface ILine extends IWarehouseDocument.ILine {
        quantity: string;
        sent_quantity: string | null;
        received_quantity: string | null;
        in_transit_quantity: string | null;
        available_quantity: string | null;
        unit_cost?: string | null;
    }
    interface IDiscrepancy {
        id: string;
        code: string | null;
        state: string;
    }
    interface IDetail extends IRow, IWarehouseDocument.IContext {
        dest_books: IWarehouseDocument.IBooks | null;
        src_location_name: string | null;
        dest_location_name: string | null;
        confirmed_by: string | null;
        confirmed_at: string | null;
        sent_by: string | null;
        sent_at: string | null;
        received_by: string | null;
        received_at: string | null;
        canceled_by: string | null;
        canceled_at: string | null;
        lines: ILine[];
        discrepancies: IDiscrepancy[];
        source_receipt?: {
            id: string;
            code: string;
        } | null;
    }
}
