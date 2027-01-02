import { tags } from 'typia';
import { BaseResponse } from '../../common.type';
export declare namespace IFollowUpLine {
    type MailTemplate = 'before_due' | 'on_due' | 'overdue_first' | 'overdue_second';
    interface ICreate {
        follow_up_level_id: number & tags.Type<'uint64'>;
        name: string;
        description?: string;
        delay: number;
        send_email: boolean;
        send_letter: boolean;
        send_sms: boolean;
        send_in_app?: boolean;
        mail_template?: MailTemplate | null;
        manual_action: boolean;
        automatic: boolean;
    }
    interface IUpdate extends Omit<Partial<ICreate>, 'follow_up_level_id'> {
    }
    interface IResponse extends BaseResponse {
        name: string;
        description: string | null;
        delay: number | string;
        send_email: boolean;
        send_letter: boolean;
        send_sms: boolean;
        send_in_app?: boolean;
        mail_template?: string | null;
        manual_action: boolean;
        automatic: boolean;
        reminder_count?: number;
    }
}
export declare namespace IFollowUpLevel {
    interface IResponse extends BaseResponse {
        shop_id: number | string;
        lines: IFollowUpLine.IResponse[];
    }
}
