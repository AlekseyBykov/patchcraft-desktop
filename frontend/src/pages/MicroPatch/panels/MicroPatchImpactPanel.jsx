export function MicroPatchImpactPanel({state, onChange, onAnalyze}) {
    return (
        <div className="row mt-4">
            <div className="col-md-6">
                <label className="form-label">Коммиты (hash)</label>
                <textarea
                    className="form-control"
                    rows={10}
                    placeholder="7822b103..."
                    value={state.commits}
                    onChange={(e) => onChange({...state, commits: e.target.value})}
                />

                <button
                    className="btn btn-primary mt-3"
                    disabled={state.loading}
                    onClick={onAnalyze}
                >
                    {state.loading ? "Анализ..." : "Определить impact"}
                </button>
            </div>

            <div className="col-md-6">
                <label className="form-label">Что копировать (patch.folder → patch.folder)</label>
                <textarea
                    className="form-control"
                    rows={14}
                    readOnly
                    value={state.result}
                />
            </div>
        </div>
    );
}
