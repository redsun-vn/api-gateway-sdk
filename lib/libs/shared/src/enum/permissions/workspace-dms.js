"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.WORKSPACE_DMS_ADMIN = exports.WORKSPACE_DMS_CONFIGURE = exports.WORKSPACE_DMS_READ = exports.WorkspaceDmsPermission = void 0;
var WorkspaceDmsPermission;
(function (WorkspaceDmsPermission) {
    WorkspaceDmsPermission["VIEW"] = "workspace_dms-view";
    WorkspaceDmsPermission["MANAGE"] = "workspace_dms-manage";
    WorkspaceDmsPermission["KB_MANAGE"] = "workspace_dms-kb_manage";
    WorkspaceDmsPermission["ADMIN"] = "workspace_dms-admin";
})(WorkspaceDmsPermission || (exports.WorkspaceDmsPermission = WorkspaceDmsPermission = {}));
exports.WORKSPACE_DMS_READ = [
    WorkspaceDmsPermission.VIEW,
    WorkspaceDmsPermission.MANAGE,
    WorkspaceDmsPermission.KB_MANAGE,
    WorkspaceDmsPermission.ADMIN,
];
exports.WORKSPACE_DMS_CONFIGURE = [
    WorkspaceDmsPermission.MANAGE,
    WorkspaceDmsPermission.ADMIN,
];
exports.WORKSPACE_DMS_ADMIN = [
    WorkspaceDmsPermission.ADMIN,
];
//# sourceMappingURL=workspace-dms.js.map