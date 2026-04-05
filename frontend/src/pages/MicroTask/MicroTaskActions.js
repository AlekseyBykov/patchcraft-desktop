import {
    analyzeImpactByCommitsApi,
    buildMicroTaskZipApi,
    previewMicroTaskMessageApi,
    revealMicroTaskZipApi,
    sendMicroTaskMessageApi
} from "./MicroTaskApi";

export async function buildMicroTaskZipAction(zip, setState) {
    if (!zip.templateFile || !zip.appVersion) return;

    setState(prev => ({
        ...prev,
        zip: {
            ...prev.zip,
            loading: true,
            report: "",
            error: null,
            downloadId: null,
        }
    }));

    try {
        const res = await buildMicroTaskZipApi(zip);

        setState(prev => ({
            ...prev,
            zip: {
                ...prev.zip,
                loading: false,
                report: res.report,
                downloadId: res.downloadId,
            }
        }));

    } catch (e) {
        setState(prev => ({
            ...prev,
            zip: {
                ...prev.zip,
                loading: false,
                error: e.message,
            }
        }));
    }
}

export async function revealMicroTaskZipAction(downloadId) {
    if (!downloadId) return;
    await revealMicroTaskZipApi(downloadId);
}

export async function buildMicroTaskMessageAction(message, setState) {
    const msg = message;

    setState(prev => ({
        ...prev,
        message: {...prev.message, loading: true, result: ""}
    }));

    try {
        const text = await previewMicroTaskMessageApi({
            zipName: msg.version,
            issues: msg.issues.split("\n").filter(Boolean),
            installTarget: msg.installTarget,
            includeSqlStep: msg.includeSqlStep
        });

        setState(prev => ({
            ...prev,
            message: {...prev.message, loading: false, result: text}
        }));

    } catch (e) {
        setState(prev => ({
            ...prev,
            message: {
                ...prev.message,
                loading: false,
                result: "Ошибка: " + e.message
            }
        }));
    }
}

export async function sendMicroTaskMessageToChatAction(messageState) {
    if (!messageState.result) {
        alert("Нет сообщения");
        return;
    }

    const res = await sendMicroTaskMessageApi(messageState.result);

    if (res !== "OK") {
        alert("Ошибка отправки: " + res);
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
