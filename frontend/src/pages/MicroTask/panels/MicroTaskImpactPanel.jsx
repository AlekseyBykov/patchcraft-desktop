export function MicroTaskImpactPanel({state, onChange, onAnalyze}) {
    return (
        <div className="row mt-4">
            <div className="col-md-6">
                <label className="form-label">Коммиты (hash)</label>
                <textarea
                    className="form-control"
                    rows={8}
                    placeholder="7822b103..."
                    value={state.commits}
                    onChange={(e) => onChange({...state, commits: e.target.value})}
                />

                <button
                    className="btn btn-primary mt-3"
                    onClick={onAnalyze}
                    disabled={!state.commits.trim() || state.loading}
                >
                    {state.loading ? "Анализ..." : "Анализировать"}
                </button>
            </div>

            <div className="col-md-6">
                <label className="form-label">Что копировать (patch.folder → patch.folder)</label>
                <textarea
                    className="form-control"
                    rows={12}
                    readOnly
                    value={state.result}
                />
            </div>
        </div>
    );
}
