export function MicroPatchAnalysisPanel({
                                            state,
                                            onChange,
                                            onAnalyze,
                                            onFetchTags,
                                        }) {
    return (
        <div className="mt-4">
            <div className="mb-3">
                <label className="form-label">Базовая версия</label>
                <input
                    className="form-control"
                    placeholder="..."
                    value={state.baseVersion}
                    onChange={(e) => onChange({...state, baseVersion: e.target.value})}
                />
            </div>

            <div className="d-flex gap-2 mb-3">
                <button
                    className="btn btn-outline-secondary"
                    disabled={state.loading}
                    onClick={onFetchTags}
                >
                    Обновить теги
                </button>

                <button
                    className="btn btn-primary"
                    disabled={state.loading || !state.baseVersion}
                    onClick={onAnalyze}
                >
                    {state.loading ? "Определяем..." : "Определить версию"}
                </button>
            </div>

            <label className="form-label">Анализ микро</label>
            <textarea
                className="form-control"
                rows={14}
                readOnly
                value={state.result}
                style={{whiteSpace: "pre-wrap"}}
            />
        </div>
    );
}
