import { tags } from 'typia';
import { IDmsCommon } from './idms-common';
export declare namespace IDmsSharing {
    type ResourceKind = 'document' | 'folder' | 'library';
    type PrincipalKind = 'staff' | 'department' | 'group';
    type ShareLevel = 'viewer' | 'editor';
    interface IShareTarget {
        resource_kind: ResourceKind;
        resource_id: IDmsCommon.Id;
    }
    interface IShareRow {
        id: string;
        resource_kind: ResourceKind;
        resource_id: string;
        principal_kind: PrincipalKind;
        principal_id: string;
        level: ShareLevel;
        created_by: string | null;
        created_at: string;
    }
    interface ISetShare extends IShareTarget {
        principal_kind: PrincipalKind;
        principal_id: IDmsCommon.Id;
        level: ShareLevel;
    }
    interface IRemoveShareQuery extends IShareTarget {
        principal_kind: PrincipalKind;
        principal_id: IDmsCommon.Id;
    }
    interface IShareResult {
        rebuild_id: string;
        pending: boolean;
        affected_documents?: number;
    }
    interface IRebuildStatusQuery {
        rebuild_id: IDmsCommon.Id;
    }
    interface IRebuildStatus {
        status: 'pending' | 'done';
        processed: number;
        total: number;
    }
    interface IEmbeddingStatus {
        pending_chunks: number;
        last_error: {
            code: string;
            at: string;
        } | null;
    }
    interface ICreateLink {
        expires_in_days: number & tags.Type<'uint32'> & tags.Minimum<1> & tags.Maximum<365>;
        allow_download?: boolean;
    }
    interface ICreatedLink {
        id: string;
        token: string;
        expires_at: string;
        allow_download: boolean;
    }
    interface ILinkRow {
        id: string;
        document_id: string;
        expires_at: string;
        revoked_at: string | null;
        allow_download: boolean;
        created_by: string | null;
        created_at: string;
        access_count: string | number;
    }
    interface IRevoked {
        revoked: true;
    }
    interface IUrlQuery {
        version_id?: IDmsCommon.Id;
        variant?: 'archive' | 'original';
        disposition?: 'inline' | 'attachment';
    }
    interface IIssuedUrl {
        url: string;
        expires_at: string;
        variant: 'archive' | 'original';
        watermarked: boolean;
    }
    interface ITrashQuery {
        reason?: string & tags.MaxLength<500>;
    }
    interface IUnarchive {
        reason: string & tags.MinLength<1> & tags.MaxLength<500>;
    }
    interface IPurgeResult {
        status: 'destroyed' | 'pending';
    }
    interface IStarred {
        starred: boolean;
    }
    interface IRestoreFolderResult {
        restored_folders: number;
        restored_documents: number;
    }
    type RetentionStart = string & tags.MinLength<1> & tags.MaxLength<40>;
    interface IRetentionPolicy {
        id: string;
        document_type_id: string | null;
        period_days: number;
        start_from: string;
        legal_basis: string | null;
        updated_at: string;
    }
    interface IRetentionList {
        items: IRetentionPolicy[];
        defaults: {
            period_days: number;
            start_from: string;
            legal_basis: string | null;
        };
    }
    interface IRetentionDeleted {
        deleted: true;
    }
    interface IUpsertRetention {
        document_type_id?: IDmsCommon.Id | null;
        period_days: number & tags.Type<'uint32'> & tags.Minimum<1> & tags.Maximum<36500>;
        start_from: RetentionStart;
        legal_basis?: (string & tags.MaxLength<500>) | null;
    }
    interface ISanityQuery {
        cursor?: IDmsCommon.Id;
        limit?: number & tags.Type<'uint32'> & tags.Minimum<1> & tags.Maximum<200>;
    }
    interface ISanityIssue {
        id: string;
        document_id: string | null;
        version_id: string | null;
        file_id: string | null;
        kind: string;
        detail: Record<string, unknown> | null;
        detected_at: string;
    }
    interface ISanityPage {
        items: ISanityIssue[];
        next_cursor: string | null;
    }
}
