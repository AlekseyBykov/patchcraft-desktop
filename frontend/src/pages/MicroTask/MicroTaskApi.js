import {
    BuildMicroTaskZip,
    PreviewMicroTaskMessage,
    RevealMicroTaskZip,
    SendMicroTaskMessage,
    AnalyzeImpactByCommits
} from "../../../wailsjs/go/main/App";

export async function buildMicroTaskZipApi(zip) {
    const base64 = await fileToBase64(zip.templateFile);

    return await BuildMicroTaskZip(
        base64,
        zip.templateFile.name,
        zip.appVersion,
        zip.issues.split("\n").filter(Boolean),
        zip.buildDateTime,
        zip.coreVersion
    );
}

async function fileToBase64(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result.split(",")[1]);
        reader.onerror = reject;
        reader.readAsDataURL(file);
    });
}

export async function revealMicroTaskZipApi(name) {
    return await RevealMicroTaskZip(name);
}

export async function previewMicroTaskMessageApi(data) {
    return await PreviewMicroTaskMessage(
        data.zipName,
        data.issues,
        data.installTarget,
        data.includeSqlStep
    );
}

export async function sendMicroTaskMessageApi(message) {
    return await SendMicroTaskMessage(message);
}

export async function analyzeImpactByCommitsApi(commits) {
    return await AnalyzeImpactByCommits(commits);
}
