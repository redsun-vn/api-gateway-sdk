import { tags } from 'typia';
export declare namespace ILegalEntity {
    interface ISave {
        legal_name: string;
        tax_code: string;
        short_name?: (string & tags.MaxLength<100>) | null;
        address?: string | null;
        time_zone?: string;
    }
    interface IUpdate {
        legal_name?: string;
        tax_code?: string;
        short_name?: (string & tags.MaxLength<100>) | null;
        address?: string | null;
        time_zone?: string;
    }
    interface IRecord {
        id: string;
        code: string;
        legal_name: string;
        short_name: string | null;
        tax_code: string | null;
        address: string | null;
        time_zone: string;
        is_default: boolean;
        active: boolean;
    }
    interface IResponse extends IRecord {
        branch_count: number;
    }
    interface IBranchOfEntity {
        id: string;
        name: string;
        active: boolean;
        legal_entity_id: string;
    }
    interface IAttach {
        branch_ids: string[] & tags.MinItems<1>;
    }
    interface IAttachResult {
        branch_id: string;
        ok: boolean;
        errorCode?: string;
    }
}
