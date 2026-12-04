import { tags } from 'typia';
export declare namespace IDmsCommon {
    type Id = string & tags.Pattern<'^[1-9][0-9]{0,18}$'>;
    type CalendarDate = string & tags.Format<'date'>;
    type Level = 'viewer' | 'editor' | 'owner';
    type Lifecycle = 'active' | 'archived' | 'trashed' | 'purging';
    type DocumentStatus = 'processing' | 'ready' | 'error' | 'needs_password';
    type ExtractionStatus = 'pending' | 'running' | 'done' | 'error' | 'needs_password';
    interface ISetFlag {
        value: boolean;
    }
}
