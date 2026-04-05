import {
    previewAppPatchLetterApi,
    previewAppPatchMessageApi,
    sendAppPatchLetterApi,
    sendAppPatchMessageToMatrixApi,
} from "./AppPatchApi";

export async function buildLetterAction(state, setState) {
    const letter = state.letter;

    if (!letter.version) {
        return;
    }

    setState((prev) => ({
        ...prev,
        letter: {
            ...letter,
            loading: true,
            result: "",
        },
    }));

    try {
        const html = await previewAppPatchLetterApi(letter.version);

        setState((prev) => ({
            ...prev,
            letter: {
                ...letter,
                loading: false,
                result: html,
            },
        }));
    } catch (e) {
        setState((prev) => ({
            ...prev,
            letter: {
                ...letter,
                loading: false,
                result: `Ошибка: ${e.message}`,
            },
        }));
    }
}

export async function buildMessageAction(state, setState) {
    const {version} = state.chat;

    if (!version) return;

    setState((prev) => ({
        ...prev,
        chat: {
            ...prev.chat,
            loading: true,
            result: "",
        },
    }));

    try {
        const text = await previewAppPatchMessageApi(version);

        setState((prev) => ({
            ...prev,
            chat: {
                ...prev.chat,
                loading: false,
                result: text,
            },
        }));
    } catch (e) {
        setState((prev) => ({
            ...prev,
            chat: {
                ...prev.chat,
                loading: false,
                result: `Ошибка: ${e.message}`,
            },
        }));
    }
}

export async function sendMessageToMatrixAction(state) {
    const {result} = state.chat;

    if (!result || !result.trim()) return;

    await sendAppPatchMessageToMatrixApi({
        message: result,
    });
}

export async function sendLetterEmailAction(state) {
    const {version} = state.letter;

    if (!version) return;

    await sendAppPatchLetterApi({version});
}
