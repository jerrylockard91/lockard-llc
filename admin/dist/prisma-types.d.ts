export declare enum SessionStatus {
    IDLE = "IDLE",
    THINKING = "THINKING",
    BROWSING = "BROWSING",
    WAITING_FOR_APPROVAL = "WAITING_FOR_APPROVAL",
    COMPLETED = "COMPLETED",
    FAILED = "FAILED"
}
export declare enum WorkflowStatus {
    DRAFT = "DRAFT",
    RUNNING = "RUNNING",
    PAUSED = "PAUSED",
    COMPLETED = "COMPLETED",
    FAILED = "FAILED"
}
export declare enum ToolKind {
    BROWSERBASE = "BROWSERBASE",
    PLAYWRIGHT = "PLAYWRIGHT",
    FETCH = "FETCH",
    SEARCH = "SEARCH",
    FORM_FILL = "FORM_FILL",
    CACHE = "CACHE",
    VOICE = "VOICE",
    HUMAN_IN_LOOP = "HUMAN_IN_LOOP"
}
export declare enum ResourceCategory {
    HOUSING = "HOUSING",
    THERAPY = "THERAPY",
    BENEFITS = "BENEFITS",
    LEGAL = "LEGAL",
    SHELTER = "SHELTER",
    SAFETY = "SAFETY"
}
export declare enum ProviderType {
    AI = "AI",
    HOUSING = "HOUSING",
    THERAPY = "THERAPY",
    BENEFITS = "BENEFITS",
    LEGAL = "LEGAL",
    SHELTER = "SHELTER"
}
export declare enum ProviderStatus {
    ACTIVE = "ACTIVE",
    DISABLED = "DISABLED",
    UNCONFIGURED = "UNCONFIGURED"
}
export declare enum SearchStatus {
    PENDING = "PENDING",
    COMPLETED = "COMPLETED",
    FAILED = "FAILED"
}
