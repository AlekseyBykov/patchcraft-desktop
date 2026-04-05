import {PreviewPatchLetter, PreviewPatchMessage, SendPatchLetter, SendPatchMessage} from "../../../wailsjs/go/main/App";

export async function previewAppPatchLetterApi(version) {
    try {
        return await PreviewPatchLetter(version);
    } catch (e) {
        throw new Error("Ошибка при формировании письма");
    }
}

export async function sendAppPatchMessageToMatrixApi({message}) {
    try {
        return await SendPatchMessage(message);
    } catch (e) {
        throw new Error("Ошибка отправки в Matrix");
    }
}

export async function previewAppPatchMessageApi(version) {
    try {
        return await PreviewPatchMessage(version);
    } catch (e) {
        throw new Error("Ошибка при формировании сообщения");
    }
}

export async function sendAppPatchLetterApi({version}) {
    try {
        return await SendPatchLetter(version);
    } catch (e) {
        throw new Error("Ошибка отправки email");
    }
}
