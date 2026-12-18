export const PERMISSIONS = {
    PROCEEDINGS: {
        VIEW: "proceedings.view",
        WRITE: "proceedings.write",
        DELETE: "proceedings.delete",
    },
    LOGS: {
        VIEW: "logs.view",
    },
    BUDGET: {
        VIEW: "budget.view",
        WRITE: "budget.write",
        DELETE: "budget.delete",
    },
    ACHIEVEMENT: {
        VIEW: "achievement.view",
        WRITE: "achievement.write",
        DELETE: "achievement.delete",
    },
    SANCTION: {
        VIEW: "sanction.view",
        WRITE: "sanction.write",
        DELETE: "sanction.delete",
    },
    MEMBERS: {
        VIEW: "members.view",
        WRITE: "members.write",
        DELETE: "members.delete",
    },
    NEWS: {
        VIEW: "news.view",
        WRITE: "news.write",
        DELETE: "news.delete",
    },
    EVENTS: {
        VIEW: "events.view",
        WRITE: "events.write",
        DELETE: "events.delete",
    },
    INTERNAL_EVENTS: {
        VIEW: "internal_events.view",
        WRITE: "internal_events.write",
        DELETE: "internal_events.delete",
    },
    SUBJECT_UPLOADS: {
        VIEW: "subject_uploads.view",
        APPROVE: "subject_uploads.approve",
        DELETE: "subject_uploads.delete",
    },
} as const;

export type Permission =
    (typeof PERMISSIONS)[keyof typeof PERMISSIONS][keyof (typeof PERMISSIONS)[keyof typeof PERMISSIONS]];
