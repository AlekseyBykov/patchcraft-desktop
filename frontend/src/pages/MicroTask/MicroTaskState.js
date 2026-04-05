// Page-level state
export function createMicroTaskState() {
    return {
        activeTab: "zip",

        zip: {
            appVersion: "",
            issues: "",
            buildDateTime: "",
            coreVersion: "7.71.54",
            templateFile: null,
            report: "",
            downloadId: null,
            loading: false,
            error: null,
        },

        message: {
            version: "",
            issues: "",
            installTarget: "PORTAL",
            includeSqlStep: false,
            result: "",
        },

        impact: {
            commits: "",
            result: "",
            loading: false,
        },
    };
}
