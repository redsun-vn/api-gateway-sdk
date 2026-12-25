import { tags } from 'typia';
import { TNewPassword } from '../password.type';
import { IAdminGroup } from './igroup';
import { AdminBaseResponse as BaseResponse } from '../common.type';
import { ADMIN_USER_ROLE } from '../../enum';
import { IAdminDepartment } from './iadmin-department.type';
export declare namespace IAdminUser {
    interface ICreate {
        email: string & tags.Format<'email'>;
        name: string;
        code?: string;
        active?: boolean;
        password: TNewPassword;
        groups?: string[];
        isTwoFactorAuthenticationEnabled?: boolean;
        createdById?: number | string;
        permissions?: string[];
        role?: ADMIN_USER_ROLE;
        parentId?: number;
        departmentId?: number | null;
        phone?: string;
        address?: string;
        position?: string;
        workLocationType?: string;
        gender?: string;
        birthday?: string;
        avatarId?: string;
        employeeType?: string;
        description?: string;
        companyId?: string;
        province?: string | null;
        district?: string | null;
        ward?: string | null;
        identityCard?: string | null;
        startWorkDate?: string | null;
    }
    interface IUpdate {
        email?: string & tags.Format<'email'>;
        name?: string;
        active?: boolean;
        groups?: string[];
        permissions?: string[];
        updatedById?: number | string;
        role?: ADMIN_USER_ROLE;
        parentId?: number | null;
        departmentId?: number | null;
        phone?: string | null;
        address?: string | null;
        position?: string | null;
        workLocationType?: string | null;
        gender?: string | null;
        birthday?: string | null;
        avatarId?: string | null;
        employeeType?: string | null;
        description?: string | null;
        companyId?: string;
        province?: string | null;
        district?: string | null;
        ward?: string | null;
        identityCard?: string | null;
        startWorkDate?: string | null;
    }
    interface IUpdatePassword {
        password: string & tags.MinLength<6>;
        newPassword: TNewPassword;
        confirmPassword: string & tags.MinLength<6>;
    }
    interface IResetPassword {
        id: string;
        newPassword: TNewPassword;
        confirmPassword: string & tags.MinLength<6>;
    }
    interface IResponse extends BaseResponse {
        name: string;
        groups?: null | IAdminGroup.IResponse[];
        active: boolean;
        email: string;
        code?: string | null;
        permissions?: null | string[];
        isTwoFactorAuthenticationEnabled: boolean;
        twoFactorAuthenticationSecret?: string | null;
        role?: ADMIN_USER_ROLE;
        parent_id?: number | string | null;
        parent?: null | IResponse;
        children?: null | IResponse[];
        departmentId?: number | string | null;
        department?: null | IAdminDepartment.IResponse;
        phone?: string | null;
        address?: string | null;
        position?: string | null;
        workLocationType?: string | null;
        gender?: string | null;
        birthday?: string | null;
        avatarId?: string | null;
        employeeType?: string | null;
        description?: string | null;
    }
    interface IResponseWithoutSecret extends BaseResponse {
        name: string;
        groups?: null | IAdminGroup.IResponse[];
        active: boolean;
        email: string;
        code?: string | null;
        permissions?: null | string[];
        isTwoFactorAuthenticationEnabled: boolean;
        role?: ADMIN_USER_ROLE;
        parent_id?: number | string | null;
        parent?: null | IResponseWithoutSecret;
        children?: null | IResponseWithoutSecret[];
        departmentId?: number | string | null;
        department?: null | IAdminDepartment.IResponse;
        phone?: string | null;
        address?: string | null;
        position?: string | null;
        workLocationType?: string | null;
        gender?: string | null;
        birthday?: string | null;
        avatarId?: string | null;
        employeeType?: string | null;
        description?: string | null;
        province?: string | null;
        district?: string | null;
        ward?: string | null;
        identityCard?: string | null;
        startWorkDate?: string | null;
    }
    interface IResponsePublic {
        name: string;
        email: string;
        phone?: string | null;
        code?: string | null;
    }
}
