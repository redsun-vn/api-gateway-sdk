import { tags } from 'typia';
import { IDmsCommon } from './idms-common';
export declare namespace IDmsLibrary {
    type Kind = 'personal' | 'department' | 'knowledge_base';
    interface IListQuery {
        include_all?: boolean;
    }
    interface IView {
        id: string;
        kind: Kind;
        owner_staff_id: string | null;
        department_id: string | null;
        name: string;
        ai_excluded: boolean;
        level: IDmsCommon.Level | null;
    }
    interface IFolderTreeQuery {
        library_id: IDmsCommon.Id;
    }
    interface IFolder {
        id: string;
        library_id: string;
        parent_id: string | null;
        name: string;
        path_ids: string[];
        ai_excluded: boolean;
    }
    type FolderName = string & tags.MinLength<1> & tags.MaxLength<255>;
    interface ICreateFolder {
        library_id: IDmsCommon.Id;
        parent_id?: IDmsCommon.Id;
        name: FolderName;
    }
    interface IRenameFolder {
        name: FolderName;
    }
    interface IMoveFolder {
        parent_id?: IDmsCommon.Id | null;
    }
    interface ITrashFolderResult {
        trashed_documents: number;
    }
    interface ISetFolderAiExcludedResult {
        changed_documents: number;
    }
}
