import { tags } from 'typia';
import { IDmsCommon } from './idms-common';
export declare namespace IDmsSearch {
    export type Scope = 'all' | 'my' | 'shared' | 'department' | 'kb' | 'archived' | 'starred';
    export type Sort = 'relevance' | 'date_desc' | 'date_asc' | 'name_asc' | 'size_desc';
    export type MimeGroup = string & tags.MinLength<1> & tags.MaxLength<30>;
    type Ids = Array<IDmsCommon.Id> & tags.MaxItems<50>;
    export type Text = string & tags.MaxLength<1024>;
    export interface IFilters {
        document_type_ids?: Ids;
        tag_ids?: Ids;
        correspondent_partner_ids?: Ids;
        owner_staff_ids?: Ids;
        creator_staff_ids?: Ids;
        library_id?: IDmsCommon.Id;
        folder_id?: IDmsCommon.Id;
        include_subfolders?: boolean;
        mime_groups?: Array<MimeGroup> & tags.MaxItems<20>;
        doc_date_from?: IDmsCommon.CalendarDate;
        doc_date_to?: IDmsCommon.CalendarDate;
        created_from?: IDmsCommon.CalendarDate;
        created_to?: IDmsCommon.CalendarDate;
    }
    export interface IQuery extends IFilters {
        q?: Text;
        scope?: Scope;
        sort?: Sort;
        page?: number & tags.Type<'uint32'> & tags.Minimum<1> & tags.Maximum<100>;
        page_size?: number & tags.Type<'uint32'> & tags.Minimum<1> & tags.Maximum<50>;
        facets?: boolean;
    }
    export interface ISnippet {
        page_no: number;
        html: string;
    }
    export interface IHit {
        id: string;
        title?: string;
        score: number;
        snippets: ISnippet[];
        [key: string]: unknown;
    }
    export interface IResponse {
        items: IHit[];
        total: number;
        total_relation?: string;
        page: number;
        page_size: number;
        window: number;
        semantic: {
            used: boolean;
            reason?: 'unavailable' | 'not_applicable' | 'error';
        };
        facets: Record<string, unknown> | null;
        took_ms: number;
    }
    export interface ISuggestQuery {
        q?: Text;
        size?: number & tags.Type<'uint32'> & tags.Minimum<1> & tags.Maximum<10>;
    }
    export interface ISuggestion {
        q: string;
        titles: Array<{
            id: string;
            title: string;
            doc_number?: string | null;
        }>;
        document_types: Array<Record<string, unknown>>;
        tags: Array<Record<string, unknown>>;
        correspondents: Array<Record<string, unknown>>;
        [key: string]: unknown;
    }
    export interface ISimilarQuery {
        size?: number & tags.Type<'uint32'> & tags.Minimum<1> & tags.Maximum<50>;
    }
    export interface ISimilar {
        document_id: string;
        items: Array<Record<string, unknown>>;
    }
    export interface IInDocumentQuery {
        q: Text;
    }
    export interface IInDocument {
        document_id: string;
        total: number;
        matches: Array<{
            page_no: number;
            chunk_index: number;
            html: string;
        }>;
    }
    export interface IReadPages {
        document_id: string;
        title: string;
        version_id: string | null;
        page_count: number | null;
        extraction_status: string | null;
        from_page: number;
        to_page: number;
        pages: Array<{
            page_no: number;
            text: string;
        }>;
        truncated: boolean;
        next_page: number | null;
    }
    export interface ISavedSearch {
        id: string;
        name: string;
        query_text: string;
        scope: Scope;
        filters: Record<string, unknown>;
        sort: Sort;
        parser_version: number;
        created_at: string;
        updated_at: string;
    }
    export interface ISavedSearchInput {
        name: string & tags.MinLength<1> & tags.MaxLength<120>;
        q?: Text;
        scope?: Scope;
        sort?: Sort;
        filters?: IFilters;
    }
    export interface IDeleted {
        id: string;
    }
    export type ISavedSearchPatch = Partial<ISavedSearchInput>;
    export {};
}
