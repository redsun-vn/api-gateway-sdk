export declare namespace IAccounting {
    interface ICaller {
        shop_id: string;
        staff_id: string;
    }
    interface IScopeQuery {
        legal_entity_id?: string;
    }
    interface IPageQuery extends IScopeQuery {
        page?: string;
        page_size?: string;
    }
    interface IPage {
        total: number;
        page: number;
        page_size: number;
    }
    interface IDone {
        done: boolean;
    }
    interface ICreated {
        id: string;
    }
    interface IApprovers {
        approvers: string[];
    }
    interface IReason {
        reason: string;
        level_no?: number;
    }
    interface INote {
        note?: string | null;
        level_no?: number;
    }
    interface IMoney {
        debit: string | null;
        credit: string | null;
    }
    interface IForeign {
        currency?: string | null;
        foreign_amount?: string | null;
        exchange_rate?: string | null;
    }
    interface IForeignBalances {
        currency: string;
        opening: IMoney;
        movement: IMoney;
        closing: IMoney;
    }
    interface IChange {
        field: string;
        before?: any;
        after?: any;
    }
    interface IHistoryRow {
        id: string;
        action: string;
        actor_id: string | null;
        actor_kind: string;
        occurred_at: string;
        reason: string | null;
        level_no?: number | null;
        on_behalf_of?: string | null;
        delegation_no?: string | null;
    }
    interface IChangeRow extends IHistoryRow {
        resource_code: string;
        record_id: string;
        record_no: string | null;
        branch_id?: string | null;
        caller_kind: string | null;
        changes: IChange[] | null;
    }
    interface IChangeList extends IPage {
        rows: IChangeRow[];
    }
    interface IAttachment {
        id: string;
        group_code: string | null;
        file_name: string;
        mime_type: string;
        size_bytes: number;
        uploaded_by: string;
        uploaded_at: string;
    }
    interface IUploadedFile {
        file_id: string;
    }
    interface IAttachmentCreate {
        file_id: string;
        file_name: string;
        group_code?: string | null;
    }
    interface IAttachmentLink {
        file_name: string;
        mime_type: string;
        url: string;
    }
    interface IExportHeader {
        legal_entity_id: string;
        legal_name: string;
        tax_code: string | null;
        time_zone: string;
        ledger_state: 'not_enabled' | 'trial' | 'official';
    }
}
