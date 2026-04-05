import {
    analyzeImpactApi,
    analyzeImpactByCommitsApi,
    analyzeMicroPatchVersionApi,
    buildMicroPatchZipApi,
    fetchMicroPatchTagsApi,
    previewMicroPatchMessageApi,
    publishMicroPatchToNexusApi,
    revealMicroPatchZipApi,
    sendMicroPatchMessageApi
} from "./MicroPatchApi";

export async function analyzeMicroPatchVersionAction(state, setState) {
    const {baseVersion} = state.analysis;

    if (!baseVersion) {
        return;
    }

    setState((prev) => ({
        ...prev,
        analysis: {
            ...prev.analysis,
            loading: true,
            result: "",
        },
    }));

    try {
        const result = await analyzeMicroPatchVersionApi(baseVersion);

        setState((prev) => ({
            ...prev,
            analysis: {
                ...prev.analysis,
                loading: false,
                result,
            },
        }));
    } catch (e) {
        setState((prev) => ({
            ...prev,
            analysis: {
                ...prev.analysis,
                loading: false,
                result: `Ошибка: ${e.message}`,
            },
        }));
    }
}

export async function buildMicroPatchZipAction(state, setState) {
    const zip = state.zip;

    if (!zip.zipFile || !zip.appVersion) {
        return;
    }

    setState((prev) => ({
        ...prev,
        zip: {
            ...prev.zip,
            loading: true,
            result: "",
            error: null,
            downloadId: null,
        },
    }));

    try {
        const response = await buildMicroPatchZipApi(zip);

        setState((prev) => ({
            ...prev,
            zip: {
                ...prev.zip,
                loading: false,
                finalVersion: response.fullVersion,
                result: response.report,
                zipName: response.fileName,
                downloadId: response.downloadId
            },
        }));
    } catch (e) {
        setState((prev) => ({
            ...prev,
            zip: {
                ...prev.zip,
                loading: false,
                result: `Ошибка: ${e.message}`,
                error: e.message,
            },
        }));
    }
}

export async function revealMicroPatchZipAction(state) {
    if (!state.zip.downloadId) return;
    await revealMicroPatchZipApi(state.zip.downloadId);
}

export async function fetchMicroPatchTagsAction(state, setState) {
    setState((prev) => ({
        ...prev,
        analysis: {
            ...prev.analysis,
            loading: true,
            result: "Обновляем теги Git..."
        }
    }));

    try {
        const result = await fetchMicroPatchTagsApi();

        setState((prev) => ({
            ...prev,
            analysis: {
                ...prev.analysis,
                loading: false,
                result: result || "Теги успешно обновлены.\nМожно запускать анализ."
            }
        }));

    } catch (e) {
        setState((prev) => ({
            ...prev,
            analysis: {
                ...prev.analysis,
                loading: false,
                result: `Ошибка: ${e.message}`
            }
        }));

    }
}

export async function publishMicroPatchToNexusAction(state, setState) {
    const {group, artifact, version, file} = state.nexus;

    if (!file || !version?.trim()) {
        alert("Укажите версию микропатча и ZIP-файл");
        return;
    }

    setState((prev) => ({
        ...prev,
        nexus: {...prev.nexus, loading: true, result: ""},
    }));

    try {
        const url = await publishMicroPatchToNexusApi(state.nexus);

        setState((prev) => ({
            ...prev,
            nexus: {
                ...prev.nexus,
                loading: false,
                result: `Артефакт успешно опубликован\n\n${url}`,
            },
        }));
    } catch (e) {
        setState((prev) => ({
            ...prev,
            nexus: {
                ...prev.nexus,
                loading: false,
                result: `Ошибка: ${e.message}`,
            },
        }));
    }
}

export async function buildMicroPatchMessageAction(state, setState) {
    const msg = state.message;

    setState((prev) => ({
        ...prev,
        message: {...prev.message, loading: true, result: ""},
    }));

    try {
        const text = await previewMicroPatchMessageApi({
            microVersion: msg.version,
            patchUrl: msg.patchUrl,
            installTargets: [msg.installTarget],
            issues: msg.tasks
                .split("\n")
                .map((t) => t.trim())
                .filter(Boolean),
            includeSqlStep: true,
        });

        setState((prev) => ({
            ...prev,
            message: {...prev.message, loading: false, result: text},
        }));
    } catch (e) {
        setState((prev) => ({
            ...prev,
            message: {
                ...prev.message,
                loading: false,
                result: `Ошибка: ${e.message}`,
            },
        }));
    }
}


export async function sendMicroPatchMessageToTeamsAction(state) {
    const msg = state.message;

    if (!msg.result) {
        alert("Сначала сформируйте сообщение");
        return;
    }

    const res = await sendMicroPatchMessageApi(msg.result);

    if (res !== "OK") {
        alert("Ошибка отправки: " + res);
    }
}

export async function analyzeImpactAction(state, setState) {
    const input = state.impact.input;

    setState(prev => ({
        ...prev,
        impact: {
            ...prev.impact,
            loading: true,
            result: "",
        }
    }));

    try {
        const files = input
            .split("\n")
            .map(f => f.trim())
            .filter(Boolean);

        const result = await analyzeImpactApi(files);

        setState(prev => ({
            ...prev,
            impact: {
                ...prev.impact,
                loading: false,
                result: result.join("\n"),
            }
        }));

    } catch (e) {
        setState(prev => ({
            ...prev,
            impact: {
                ...prev.impact,
                loading: false,
                result: "Ошибка: " + e.message,
            }
        }));
    }
}

export async function analyzeImpactByCommitsAction(state, setState) {
    const commits = state.impact.commits
        .split("\n")
        .map(c => c.trim())
        .filter(Boolean);

    if (!commits.length) return;

    setState(prev => ({
        ...prev,
        impact: {
            ...prev.impact,
            loading: true,
            result: ""
        }
    }));

    try {
        const res = await analyzeImpactByCommitsApi(commits);

        setState(prev => ({
            ...prev,
            impact: {
                ...prev.impact,
                loading: false,
                result: res.join("\n")
            }
        }));

    } catch (e) {
        setState(prev => ({
            ...prev,
            impact: {
                ...prev.impact,
                loading: false,
                result: "Ошибка: " + e.message
            }
        }));
    }
}
