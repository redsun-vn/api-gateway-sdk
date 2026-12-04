import { tags } from 'typia';
export declare namespace IDmsSettings {
    type OcrMode = 'skip_text' | 'redo_ocr' | 'force_ocr';
    type AccessDefault = 'viewer' | 'editor';
    interface IFolderTemplate {
        name: string & tags.MinLength<1> & tags.MaxLength<255>;
        children?: IFolderTemplate[];
    }
    interface ILibraryDefaultLevels {
        department_member: AccessDefault;
        knowledge_base: AccessDefault;
    }
    interface IPublicLink {
        enabled: boolean;
        max_days: number & tags.Type<'uint32'> & tags.Minimum<1> & tags.Maximum<365>;
    }
    interface IWatermark {
        enabled: boolean;
        template: string & tags.MaxLength<200>;
        opacity: number & tags.Minimum<0.05> & tags.Maximum<0.8>;
    }
    interface IView {
        updated_at: string;
        user_quota_bytes: string | null;
        max_file_bytes: string;
        default_folder_tree: IFolderTemplate[];
        download_filename_template: string;
        library_default_levels: ILibraryDefaultLevels;
        public_link: IPublicLink;
        watermark: IWatermark;
        trash_retention_days: number;
        ocr_mode: OcrMode;
    }
    interface IUpdate {
        expected_updated_at: string & tags.MinLength<1> & tags.MaxLength<40>;
        user_quota_bytes?: (number & tags.Type<'uint64'>) | null;
        max_file_bytes?: number & tags.Type<'uint64'>;
        default_folder_tree?: IFolderTemplate[];
        download_filename_template?: string & tags.MaxLength<200>;
        library_default_levels?: ILibraryDefaultLevels;
        public_link?: IPublicLink;
        watermark?: IWatermark;
        trash_retention_days?: number & tags.Type<'uint32'> & tags.Minimum<1> & tags.Maximum<3650>;
        ocr_mode?: OcrMode;
    }
    interface IUserQuota {
        used_bytes: string;
        limit_bytes: string | null;
    }
    interface IShopUsage {
        shop_limit: number | null;
        shop_used: number;
        dms_originals_bytes: number;
        dms_derivatives_bytes: number;
    }
    interface IQuota {
        user: IUserQuota;
        shop: IShopUsage | null;
    }
}
