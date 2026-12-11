import { tags } from 'typia';
export declare namespace IBusinessEmail {
    interface IEnvelope<T> {
        code: number;
        message: string;
        data: T;
    }
    type TScope = 'mine' | 'unassigned' | 'all';
    interface IRecipient {
        address: string & tags.MaxLength<254>;
        name?: string & tags.MaxLength<255>;
    }
    interface IAttachmentRef {
        file_id: number & tags.Type<'uint32'>;
        filename: string & tags.MinLength<1> & tags.MaxLength<255>;
    }
    interface ISendRequest {
        request_id: string & tags.Pattern<'^[A-Za-z0-9_-]{8,64}$'>;
        thread_id?: (number & tags.Type<'uint32'>) | null;
        to?: IRecipient[] & tags.MaxItems<10>;
        cc?: IRecipient[] & tags.MaxItems<10>;
        bcc?: IRecipient[] & tags.MaxItems<10>;
        include_default_recipient?: boolean;
        subject?: string & tags.MaxLength<998>;
        body_html: string & tags.MinLength<1> & tags.MaxLength<262144>;
        attachments?: IAttachmentRef[] & tags.MaxItems<10>;
    }
    interface IResendRequest {
        request_id: string & tags.Pattern<'^[A-Za-z0-9_-]{8,64}$'>;
        confirm_unknown?: boolean;
    }
    interface IThreadListQuery {
        limit?: number & tags.Type<'uint32'> & tags.Maximum<50>;
        offset?: number & tags.Type<'uint32'>;
    }
    interface IThreadGetQuery {
        limit?: number & tags.Type<'uint32'> & tags.Maximum<200>;
        before_id?: number & tags.Type<'uint32'>;
    }
    interface IInboxQuery {
        scope?: TScope;
        unread_only?: boolean;
        search?: string & tags.MaxLength<100>;
        object_type?: string & tags.Pattern<'^[a-z_]{1,40}$'>;
        awaiting_reply?: boolean;
        has_failed?: boolean;
        limit?: number & tags.Type<'uint32'> & tags.Maximum<50>;
        cursor_at?: string & tags.Format<'date-time'>;
        cursor_id?: number & tags.Type<'uint32'>;
    }
    interface ICursor {
        at: string;
        id: number;
    }
    interface ICounts {
        total: number;
        unread: number;
    }
    interface IThread {
        id: number;
        module: string;
        object_type: string;
        object_id: string;
        subject: string;
        owner_staff_id: number | null;
        last_outbound_staff_id: number | null;
        last_message_at: string | null;
        last_inbound_at: string | null;
        unread: boolean;
        created_at: string | null;
    }
    interface ILastMessage {
        id: number;
        direction: 'inbound' | 'outbound';
        status: string;
        from_address: string;
        from_name: string | null;
    }
    interface IThreadListItem extends IThread {
        last_message: ILastMessage | null;
    }
    interface IInboxItem extends IThreadListItem {
        object_name: string | null;
    }
    interface IInboxResponse {
        scope: TScope;
        items: IInboxItem[];
        next_cursor: ICursor | null;
        counts: Record<TScope, ICounts>;
    }
    interface IStatusQuery {
        module: string;
    }
    type TNotReadyReason = 'no_channel' | 'no_mailbox' | 'mailbox_unverified' | 'mailbox_error';
    interface IStatusResponse {
        ready: boolean;
        reason?: TNotReadyReason;
        can_configure: boolean;
    }
    interface IDefaultRecipient {
        masked_address: string | null;
        name: string | null;
    }
    interface IUploadedAttachment {
        file_id: number;
        filename: string;
        mime: string;
        size: number;
    }
    interface IAttachmentUrl {
        url: string;
        expires_at: number | null;
    }
    interface IRelatedGroup {
        object_type: string;
        object_id: string;
        visible: boolean;
        name?: string | null;
        stage?: string | null;
        owner_staff_id: number | null;
        thread_count: number;
        unread_count: number;
        last_message_at: string | null;
        threads?: IThreadListItem[];
    }
    interface IRelatedResponse {
        groups: IRelatedGroup[];
    }
    interface IMailboxCreateRequest {
        name: string & tags.MinLength<1> & tags.MaxLength<120>;
        address: string & tags.MaxLength<254>;
        host: string & tags.MaxLength<255>;
        port?: number & tags.Type<'uint32'>;
        username: string & tags.MaxLength<254>;
        password: string & tags.MinLength<1> & tags.MaxLength<1024>;
        sender_identity_id?: (number & tags.Type<'uint32'>) | null;
    }
    interface IMailboxUpdateRequest {
        name?: string & tags.MaxLength<120>;
        address?: string & tags.MaxLength<254>;
        host?: string & tags.MaxLength<255>;
        port?: number & tags.Type<'uint32'>;
        username?: string & tags.MaxLength<254>;
        password?: string & tags.MaxLength<1024>;
        sender_identity_id?: (number & tags.Type<'uint32'>) | null;
    }
    interface IPollNowResponse {
        state: 'queued' | 'already_running';
    }
    interface IPollResult {
        trigger: string;
        started_at: string;
        finished_at: string | null;
        scanned: number;
        matched: number;
        stored: number;
        pending: number;
        error_code?: string;
    }
    interface IPollStatusResponse {
        state: string;
        last_poll_at: string | null;
        last_poll_result: IPollResult | null;
        next_poll_at: string | null;
    }
    interface IAssignModuleRequest {
        mailbox_id: number & tags.Type<'uint32'>;
    }
    interface ITemplateQuery {
        module: string;
    }
    interface ITemplateListQuery extends ITemplateQuery {
        search?: string & tags.MaxLength<100>;
        scope?: 'shop' | 'personal';
        limit?: number & tags.Type<'uint32'> & tags.Minimum<1> & tags.Maximum<50>;
        offset?: number & tags.Type<'uint32'>;
    }
    interface ITemplateWriteRequest {
        module: string;
        scope: 'shop' | 'personal';
        name: string & tags.MinLength<1> & tags.MaxLength<120>;
        subject: string & tags.MaxLength<998>;
        body_html: string & tags.MaxLength<262144>;
    }
    interface ITemplateDeleteQuery {
        module: string;
        scope: 'shop' | 'personal';
    }
    interface IChannelUnread {
        mine: number;
        unassigned: number;
        all: number;
    }
}
