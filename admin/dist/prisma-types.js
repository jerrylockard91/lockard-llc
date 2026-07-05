"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SearchStatus = exports.ProviderStatus = exports.ProviderType = exports.ResourceCategory = exports.ToolKind = exports.WorkflowStatus = exports.SessionStatus = void 0;
var SessionStatus;
(function (SessionStatus) {
    SessionStatus["IDLE"] = "IDLE";
    SessionStatus["THINKING"] = "THINKING";
    SessionStatus["BROWSING"] = "BROWSING";
    SessionStatus["WAITING_FOR_APPROVAL"] = "WAITING_FOR_APPROVAL";
    SessionStatus["COMPLETED"] = "COMPLETED";
    SessionStatus["FAILED"] = "FAILED";
})(SessionStatus || (exports.SessionStatus = SessionStatus = {}));
var WorkflowStatus;
(function (WorkflowStatus) {
    WorkflowStatus["DRAFT"] = "DRAFT";
    WorkflowStatus["RUNNING"] = "RUNNING";
    WorkflowStatus["PAUSED"] = "PAUSED";
    WorkflowStatus["COMPLETED"] = "COMPLETED";
    WorkflowStatus["FAILED"] = "FAILED";
})(WorkflowStatus || (exports.WorkflowStatus = WorkflowStatus = {}));
var ToolKind;
(function (ToolKind) {
    ToolKind["BROWSERBASE"] = "BROWSERBASE";
    ToolKind["PLAYWRIGHT"] = "PLAYWRIGHT";
    ToolKind["FETCH"] = "FETCH";
    ToolKind["SEARCH"] = "SEARCH";
    ToolKind["FORM_FILL"] = "FORM_FILL";
    ToolKind["CACHE"] = "CACHE";
    ToolKind["VOICE"] = "VOICE";
    ToolKind["HUMAN_IN_LOOP"] = "HUMAN_IN_LOOP";
})(ToolKind || (exports.ToolKind = ToolKind = {}));
var ResourceCategory;
(function (ResourceCategory) {
    ResourceCategory["HOUSING"] = "HOUSING";
    ResourceCategory["THERAPY"] = "THERAPY";
    ResourceCategory["BENEFITS"] = "BENEFITS";
    ResourceCategory["LEGAL"] = "LEGAL";
    ResourceCategory["SHELTER"] = "SHELTER";
    ResourceCategory["SAFETY"] = "SAFETY";
})(ResourceCategory || (exports.ResourceCategory = ResourceCategory = {}));
var ProviderType;
(function (ProviderType) {
    ProviderType["AI"] = "AI";
    ProviderType["HOUSING"] = "HOUSING";
    ProviderType["THERAPY"] = "THERAPY";
    ProviderType["BENEFITS"] = "BENEFITS";
    ProviderType["LEGAL"] = "LEGAL";
    ProviderType["SHELTER"] = "SHELTER";
})(ProviderType || (exports.ProviderType = ProviderType = {}));
var ProviderStatus;
(function (ProviderStatus) {
    ProviderStatus["ACTIVE"] = "ACTIVE";
    ProviderStatus["DISABLED"] = "DISABLED";
    ProviderStatus["UNCONFIGURED"] = "UNCONFIGURED";
})(ProviderStatus || (exports.ProviderStatus = ProviderStatus = {}));
var SearchStatus;
(function (SearchStatus) {
    SearchStatus["PENDING"] = "PENDING";
    SearchStatus["COMPLETED"] = "COMPLETED";
    SearchStatus["FAILED"] = "FAILED";
})(SearchStatus || (exports.SearchStatus = SearchStatus = {}));
