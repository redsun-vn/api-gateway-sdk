import { IWarehouseDocument } from './iwarehouse-document.type';
export declare namespace IStockDestroy {
    interface IQuery extends IWarehouseDocument.IListQuery {
        reason_groups?: string;
        awaiting_me?: string;
    }
    type IUseTreatment = 'prepaid' | 'selling' | 'administration';
    interface ISave extends IWarehouseDocument.IVersion {
        warehouse_id: string;
        stock_location_id?: string | null;
        date?: string | null;
        reason_group: 'quality_rejected' | 'expired' | 'damaged' | 'other' | 'internal_use';
        use_treatment?: IUseTreatment | null;
        reason: string;
        name?: string | null;
        note?: string | null;
        lines: Array<{
            variant_id: string;
            quantity: IWarehouseDocument.IAmount;
            stock_lot_id?: string | null;
        }>;
    }
    interface IRow extends IWarehouseDocument.IHeader {
        name: string | null;
        warehouse_id: string;
        warehouse_name: string;
        branch_id: string;
        stock_location_id: string;
        date: string | null;
        reason_group: string | null;
        use_treatment?: IUseTreatment | null;
        reason: string | null;
        note: string | null;
        total_amount?: string | null;
        self_approved: boolean | null;
        submitted_by: string | null;
        submitted_at: string | null;
        total_quantity: string;
    }
    interface IList extends IWarehouseDocument.IPage {
        items: IRow[];
    }
    interface ILine extends IWarehouseDocument.ILine {
        line_no: number | null;
        stock_lot_id: string | null;
        lot_name: string | null;
        lot_expired_on?: string | null;
        quantity: string;
        available_quantity: string;
        unit_cost?: string | null;
        amount?: string | null;
    }
    interface IAttachment {
        id: string;
        kind: 'minutes' | 'photo';
        file_name: string;
        mime_type: string;
        size: number;
        uploaded_by: string;
        created_at: string;
    }
    interface IAttachmentQuery {
        kind: 'minutes' | 'photo';
    }
    interface IDetail extends IRow, IWarehouseDocument.IContext, IWarehouseDocument.IApproval {
        location_name: string | null;
        approver_staff_id: string | null;
        approved_at: string | null;
        rejected_reason: string | null;
        executed_by: string | null;
        executed_at: string | null;
        canceled_by: string | null;
        canceled_at: string | null;
        returned_by?: string | null;
        returned_at?: string | null;
        return_reason?: string | null;
        reference_code: string | null;
        reference_id: string | null;
        is_period_adjustment: boolean | null;
        late_reason: string | null;
        under_approval_limit: boolean | null;
        lines: ILine[];
        attachments: IAttachment[];
    }
}
