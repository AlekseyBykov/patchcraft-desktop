// Page-level state
export function createAppPatchState() {
    return {
        activeTab: "letter",
        letter: {
            version: "",
            result: "",
            loading: false,
        },
        chat: {
            version: "",
            result: "",
            loading: false,
        },
    };
}
