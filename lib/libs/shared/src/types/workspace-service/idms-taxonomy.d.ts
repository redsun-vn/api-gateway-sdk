import { tags } from 'typia';
import { IDmsCommon } from './idms-common';
export declare namespace IDmsTaxonomy {
    type Name = string & tags.MinLength<1> & tags.MaxLength<120>;
    type Color = string & tags.Pattern<'^#[0-9a-fA-F]{6}$'>;
    interface IItem {
        id: string;
        name: string;
        color?: string | null;
        code?: string | null;
        created?: boolean;
    }
    interface IListQuery {
        q?: string & tags.MaxLength<100>;
    }
    interface ICreateTag {
        name: Name;
        color?: Color;
    }
    interface IUpdateTag {
        name?: Name;
        color?: Color | null;
    }
    interface ICreateDocumentType {
        name: Name;
        code?: string & tags.MinLength<1> & tags.MaxLength<32>;
    }
    interface IUpdateDocumentType {
        name?: Name;
        code?: (string & tags.MinLength<1> & tags.MaxLength<32>) | null;
    }
    interface IDeleted {
        deleted: true;
    }
    type RuleTarget = 'tag' | 'document_type' | 'correspondent';
    type RuleAlgorithm = 'any' | 'all' | 'exact' | 'regex' | 'fuzzy';
    type RuleApplyOn = 'filename' | 'content' | 'both';
    interface IRule {
        id: string;
        name: string;
        target_kind: RuleTarget;
        target_id: string;
        algorithm: RuleAlgorithm;
        pattern: string;
        case_sensitive: boolean;
        apply_on: RuleApplyOn;
        priority: number;
        enabled: boolean;
    }
    interface ICreateRule {
        name: Name;
        target_kind: RuleTarget;
        target_id: IDmsCommon.Id;
        algorithm: RuleAlgorithm;
        pattern: string & tags.MinLength<1> & tags.MaxLength<500>;
        case_sensitive?: boolean;
        apply_on?: RuleApplyOn;
        priority?: number & tags.Type<'uint32'> & tags.Maximum<10000>;
        enabled?: boolean;
    }
    type IUpdateRule = Partial<ICreateRule>;
}
