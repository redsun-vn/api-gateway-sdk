import { tags } from 'typia';
import { IDmsCommon } from './idms-common';
export declare namespace IDmsDocument {
    interface ITag {
        id: string;
        name: string;
    }
    interface IView {
        id: string;
        library_id: string;
        folder_id: string | null;
        title: string;
        code: string | null;
        doc_number: string | null;
        doc_date: string | null;
        document_type_id: string | null;
        correspondent_partner_id: string | null;
        correspondent_name: string | null;
        owner_staff_id: string;
        created_by: string;
        current_version_id: string | null;
        status: IDmsCommon.DocumentStatus;
        lifecycle: IDmsCommon.Lifecycle;
        trashed_at: string | null;
        archived_at: string | null;
        retention_until: string | null;
        ai_excluded: boolean;
        ai_excluded_effective: boolean;
        custom_fields: Record<string, unknown>;
        suggestions: Record<string, unknown>;
        page_count: number | null;
        sniffed_mime: string | null;
        size: string;
        created_at: string;
        updated_at: string;
        tags: ITag[];
    }
    interface IVersion {
        id: string;
        version_no: number;
        sha256: string;
        size: string;
        sniffed_mime: string;
        original_filename: string;
        page_count: number | null;
        source_page_count: number | null;
        extraction_notes: string[];
        extraction_status: IDmsCommon.ExtractionStatus;
        extraction_error: string | null;
        legacy_font_detected: boolean;
        truncated: boolean;
        uploaded_by: string;
        created_at: string;
    }
    interface IDetail extends IView {
        level: IDmsCommon.Level | null;
        current_version: IVersion | null;
    }
    interface IPage {
        items: IView[];
        next_cursor: string | null;
    }
    interface IListQuery {
        library_id?: IDmsCommon.Id;
        folder_id?: IDmsCommon.Id;
        include_subfolders?: boolean;
        view?: 'my' | 'shared' | 'department' | 'kb' | 'starred' | 'recent' | 'archived' | 'trash';
        lifecycle?: 'active' | 'archived' | 'trashed';
        status?: IDmsCommon.DocumentStatus;
        document_type_id?: IDmsCommon.Id;
        correspondent_partner_id?: IDmsCommon.Id;
        owner_staff_id?: IDmsCommon.Id;
        tag_ids?: Array<IDmsCommon.Id> & tags.MaxItems<30>;
        doc_date_from?: IDmsCommon.CalendarDate;
        doc_date_to?: IDmsCommon.CalendarDate;
        q?: string & tags.MaxLength<200>;
        cursor?: IDmsCommon.Id;
        limit?: number & tags.Type<'uint32'> & tags.Minimum<1> & tags.Maximum<100>;
    }
    interface IMetadata {
        title?: string & tags.MinLength<1> & tags.MaxLength<500>;
        folder_id?: IDmsCommon.Id | null;
        doc_number?: (string & tags.MaxLength<120>) | null;
        doc_date?: IDmsCommon.CalendarDate | null;
        document_type_id?: IDmsCommon.Id | null;
        correspondent_partner_id?: IDmsCommon.Id | null;
        correspondent_name?: (string & tags.MaxLength<255>) | null;
        tag_ids?: Array<IDmsCommon.Id> & tags.MaxItems<30>;
        custom_fields?: Record<string, unknown>;
    }
    interface IMove {
        library_id?: IDmsCommon.Id;
        folder_id?: IDmsCommon.Id | null;
    }
    interface IBulkPatch {
        document_type_id?: IDmsCommon.Id | null;
        add_tag_ids?: Array<IDmsCommon.Id> & tags.MaxItems<30>;
        remove_tag_ids?: Array<IDmsCommon.Id> & tags.MaxItems<30>;
        folder_id?: IDmsCommon.Id | null;
    }
    interface IBulkUpdate {
        ids: Array<IDmsCommon.Id> & tags.MinItems<1> & tags.MaxItems<200>;
        patch: IBulkPatch;
    }
    interface IBulkResult {
        updated: string[];
        failed: Array<{
            id: string;
            error_code: string;
        }>;
    }
    interface IVersionRow {
        id: string;
        version_no: number;
        size: string;
        sniffed_mime: string;
        original_filename: string;
        page_count: number | null;
        extraction_status: IDmsCommon.ExtractionStatus;
        extraction_error: string | null;
        restored_from_version_id: string | null;
        uploaded_by: string;
        comment: string | null;
        created_at: string;
    }
    interface IVersionResult {
        document: IDetail;
        version_id: string | null;
    }
    interface IEvent {
        id: string;
        document_id: string | null;
        kind: string;
        actor_staff_id: string | null;
        data: Record<string, unknown>;
        created_at: string;
    }
    interface IEventPage {
        items: IEvent[];
        next_cursor: string | null;
    }
    interface IEventQuery {
        kind?: string & tags.MaxLength<40>;
        cursor?: IDmsCommon.Id;
        limit?: number & tags.Type<'uint32'> & tags.Minimum<1> & tags.Maximum<200>;
    }
    interface IUploadQuery {
        size: number & tags.Type<'uint64'> & tags.Minimum<1>;
        library_id?: IDmsCommon.Id;
        folder_id?: IDmsCommon.Id;
        bulk?: boolean;
    }
}
