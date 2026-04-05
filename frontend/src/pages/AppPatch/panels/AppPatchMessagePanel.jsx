export function AppPatchMessagePanel({state, onChange, onBuild, onSend}) {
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

            <div className="mb-3 d-flex gap-2">
                <button
                    className="btn btn-primary"
                    disabled={state.loading || !state.version.trim()}
                    onClick={onBuild}
                >
                    {state.loading ? "Формирование..." : "Сформировать"}
                </button>

                <button
                    className="btn btn-success"
                    disabled={!state.result}
                    onClick={onSend}
                >
                    Отправить в чат
                </button>
            </div>

            <label className="form-label">Сообщение</label>
            <textarea
                className="form-control"
                rows={3}
                readOnly
                value={state.result}
            />
        </div>
    );
}
