export function AppPatchLetterPanel({state, onChange, onBuild, onSend}) {
    return (
        <div className="mt-4">
            <div className="mb-3">
                <label className="form-label">Версия приклада</label>
                <input
                    className="form-control"
                    value={state.version}
                    onChange={(e) => onChange({...state, version: e.target.value})}
                    placeholder="..."
                />
            </div>

            <div className="d-flex gap-2 mb-4">
                <button
                    className="btn btn-primary"
                    disabled={state.loading || !state.version}
                    onClick={onBuild}
                >
                    {state.loading ? "Формирование..." : "Сформировать"}
                </button>

                <button
                    className="btn btn-outline-secondary"
                    disabled={!state.result}
                    onClick={() => copyHtmlToClipboard(state.result)}
                >
                    Копировать для Outlook
                </button>

                <button
                    className="btn btn-success"
                    disabled={!state.result}
                    onClick={onSend}
                >
                    Отправить email
                </button>
            </div>

            <label className="form-label">Предпросмотр письма</label>
            <div
                className="border rounded p-3"
                style={{maxHeight: "40vh", overflowY: "auto"}}
            >
                {state.result ? (
                    <div dangerouslySetInnerHTML={{__html: state.result}}/>
                ) : (
                    <div className="text-muted">
                        Письмо будет доступно после формирования
                    </div>
                )}
            </div>
        </div>
    );
}

async function copyHtmlToClipboard(html) {
    try {
        await navigator.clipboard.write([
            new ClipboardItem({
                "text/html": new Blob([html], {type: "text/html"}),
                "text/plain": new Blob([html], {type: "text/plain"}),
            }),
        ]);

        alert("Скопировано");
    } catch (e) {
        console.error(e);

        const textarea = document.createElement("textarea");
        textarea.value = html;
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand("copy");
        document.body.removeChild(textarea);

        alert("Скопировано");
    }
}
