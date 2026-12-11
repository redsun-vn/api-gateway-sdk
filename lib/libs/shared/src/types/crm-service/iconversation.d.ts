import { tags } from 'typia';
export declare namespace IConversation {
    interface IListQuery {
        channel?: string;
        status?: string;
        assignment?: 'mine' | 'unassigned' | 'all';
        awaiting_reply?: boolean;
        sort?: 'waiting_longest';
        since?: string & tags.Format<'date-time'>;
        partner_uuid?: string;
        page?: number;
        limit?: number;
    }
    interface ICountsResponse {
        mine: number | string;
        unassigned: number | string;
        all: number | string;
        by_channel?: Record<string, {
            mine: number | string;
            unassigned: number | string;
            all: number | string;
        }>;
    }
    interface IConversationItem {
        id: number | string;
        shop_id: number | string;
        channel: string;
        page_or_oa_id: string;
        external_thread_id: string;
        status: string;
        assigned_staff_id: number | string | null;
        owning_branch_id: number | string | null;
        channel_identity_id: number | string | null;
        customer_name: string | null;
        customer_phone: string | null;
        contact_type?: 'customer' | 'lead' | null;
        partner_uuid?: string | null;
        lead_id?: number | string | null;
        last_message_text: string | null;
        last_message_at: string | null;
        window_expires_at: string | null;
        unread_count: number;
        last_inbound_at?: string | null;
        first_response_at?: string | null;
        createdAt: string;
        updatedAt: string;
    }
    interface IMessageItem {
        id: number | string;
        conversation_id: number | string;
        shop_id: number | string;
        channel: string;
        external_msg_id: string | null;
        direction: string;
        sender_external_id: string | null;
        content_type: string;
        text: string | null;
        attachments: {
            url: string;
            contentType: string;
        }[] | null;
        request_id: string | null;
        send_status: string | null;
        error_code: string | null;
        delivery_status?: string | null;
        delivered_at?: string | null;
        read_at?: string | null;
        sent_at: string;
        createdAt: string;
        media_refs?: IMediaRef[];
    }
    interface IMediaRef {
        id: string;
        content_type: string | null;
        media_status: string;
    }
    interface IListResponse {
        items: IConversationItem[];
        total: number;
    }
    interface IDetailResponse {
        conversation: IConversationItem;
        messages: IMessageItem[];
    }
    interface ISendAttachment {
        url?: string;
        attachmentId?: string;
        contentType: string;
    }
    interface ISendReplyBody {
        request_id: string & tags.Format<'uuid'>;
        text?: string;
        attachment?: ISendAttachment;
    }
    interface ISendReplyResponse {
        message_id: number | string;
        status: string;
        external_msg_id: string | null;
    }
    interface IMarkReadResponse {
        id: number | string;
        unread_count: number;
    }
    interface IAttachmentAccessResponse {
        url: string;
        expires_at: number | null;
    }
    interface IReassignBody {
        staff_id: number;
    }
    interface IReassignResponse {
        conversation_id: number | string;
        assigned_staff_id: number | string;
    }
    interface ILinkContactBody {
        lead_id?: number | string;
        partner_uuid?: string;
    }
    interface ILinkContactResponse {
        conversation_id: number | string;
        lead_id: number | string | null;
        partner_uuid: string | null;
        contact_type: 'customer' | 'lead' | null;
    }
    interface IInitiateBody {
        channel: string;
        channel_identity_id?: number | string;
        recipient_external_id?: string;
        partner_uuid?: string;
        text?: string;
        attachment?: ISendAttachment;
        request_id: string & tags.Format<'uuid'>;
    }
    interface IInitiateResponse {
        conversation_id: number | string;
        message_id: number | string;
        status: string;
        external_msg_id: string | null;
        window_expires_at: Date | string | null;
    }
}
