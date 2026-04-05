import {
    AnalyzeMicroPatchVersion,
    BuildMicroPatchZip,
    FetchMicroPatchTags,
    PreviewMicroPatchMessage,
    PublishMicroPatchToNexus,
    RevealMicroPatchZip,
    SendMicroPatchMessage,
    AnalyzeImpact,
    AnalyzeImpactByCommits
} from "../../../wailsjs/go/main/App";

export async function analyzeMicroPatchVersionApi(baseVersion) {
    return await AnalyzeMicroPatchVersion(baseVersion);
}

export async function previewMicroPatchMessageApi(data) {
    return await PreviewMicroPatchMessage(
        data.microVersion,
        data.patchUrl,
        data.installTargets[0],
        data.issues
    );
}

export async function buildMicroPatchZipApi(zip) {
    const base64 = await fileToBase64(zip.zipFile);
    return await BuildMicroPatchZip(
        base64,
        zip.zipFile.name,
        zip.appVersion,
        zip.finalVersion,
        zip.dateTime,
        zip.coreVersion
    );
}

export async function fetchMicroPatchTagsApi() {
    return await FetchMicroPatchTags();
}

export async function revealMicroPatchZipApi(name) {
    return await RevealMicroPatchZip(name);
}

async function fileToBase64(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result.split(",")[1]);
        reader.onerror = reject;
        reader.readAsDataURL(file);
    });
}

export async function sendMicroPatchMessageApi(message) {
    return await SendMicroPatchMessage(message);
}

export async function publishMicroPatchToNexusApi(nexus) {
    const base64 = await fileToBase64(nexus.file);

    return await PublishMicroPatchToNexus(
        base64,
        nexus.file.name,
        nexus.group,
        nexus.artifact,
        nexus.version
    );
}

export async function analyzeImpactApi(files) {
    return await AnalyzeImpact(files);
}

export async function analyzeImpactByCommitsApi(commits) {
    return await AnalyzeImpactByCommits(commits);
}
