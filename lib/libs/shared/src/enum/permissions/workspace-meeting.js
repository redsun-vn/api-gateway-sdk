"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.WORKSPACE_MEETING_ROOMS = exports.WORKSPACE_MEETING_USE = exports.WorkspaceMeetingPermission = void 0;
var WorkspaceMeetingPermission;
(function (WorkspaceMeetingPermission) {
    WorkspaceMeetingPermission["USE"] = "workspace_meeting-use";
    WorkspaceMeetingPermission["ROOMS"] = "workspace_meeting-rooms";
    WorkspaceMeetingPermission["ADMIN"] = "workspace_meeting-admin";
})(WorkspaceMeetingPermission || (exports.WorkspaceMeetingPermission = WorkspaceMeetingPermission = {}));
exports.WORKSPACE_MEETING_USE = [
    WorkspaceMeetingPermission.USE,
    WorkspaceMeetingPermission.ROOMS,
    WorkspaceMeetingPermission.ADMIN,
];
exports.WORKSPACE_MEETING_ROOMS = [
    WorkspaceMeetingPermission.ROOMS,
    WorkspaceMeetingPermission.ADMIN,
];
//# sourceMappingURL=workspace-meeting.js.map