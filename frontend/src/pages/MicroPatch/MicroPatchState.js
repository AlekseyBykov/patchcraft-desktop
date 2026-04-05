// Page-level state
export function createMicroPatchState() {
    return {
        activeTab: "analysis",

        analysis: {
            baseVersion: "",
            result: "",
            loading: false,
        },

        impact: {
            commits: "",
            result: "",
            loading: false
        },

        zip: {
            appVersion: "",
            finalVersion: "",
            dateTime: "",
            coreVersion: "...",
            zipFile: null,
            result: "",
            loading: false,
            downloadId: null,
            error: null,
        },

        message: {
            version: "",
            patchUrl: "",
            installTarget: "TARGET_1 и TARGET_2",
            tasks: "",
            result: "",
        },

        nexus: {
            repository: "patch",
            group: "VERSION",
            artifact: "m",
            version: "",
            file: null,
            loading: false,
            result: "",
        },
    };
}
