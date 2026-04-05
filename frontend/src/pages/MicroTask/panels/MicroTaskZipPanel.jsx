export function MicroTaskZipPanel({state, onChange, onBuild, onOpen}) {
    return (
        <div className="row mt-4">
            <div className="col-md-6">
                <div className="mb-3">
                    <label className="form-label">Версия приклада</label>
                    <input
                        className="form-control"
                        value={state.appVersion}
                        onChange={(e) => onChange({...state, appVersion: e.target.value})}
                        placeholder="..."
                    />
                </div>

                <div className="mb-3">
                    <label className="form-label">Задачи</label>
                    <textarea
                        className="form-control"
                        rows={4}
                        value={state.issues}
                        onChange={(e) => onChange({...state, issues: e.target.value})}
                        placeholder="..."
                    />
                </div>

                <div className="mb-3">
                    <label className="form-label">Дата / время</label>
                    <input
                        type="datetime-local"
                        className="form-control"
                        value={state.buildDateTime}
                        onChange={(e) =>
                            onChange({
                                ...state,
                                buildDateTime: e.target.value,
                            })
                        }
                    />
                </div>

                <div className="mb-3">
                    <label className="form-label">Версия ядра</label>
                    <input
                        className="form-control bg-light"
                        value={state.coreVersion}
                        placeholder="..."
                        onChange={(e) =>
                            onChange({
                                ...state,
                                coreVersion: e.target.value,
                            })
                        }
                    />
                </div>

                <div className="mb-3">
                    <label className="form-label">Прототип ZIP</label>
                    <input
                        type="file"
                        className="form-control"
                        onChange={(e) =>
                            onChange({
                                ...state,
                                templateFile: e.target.files[0],
                            })
                        }
                    />
                </div>

                <button
                    className="btn btn-primary me-2"
                    disabled={state.loading}
                    onClick={() => onBuild(state)}
                >
                    {state.loading ? "Формирование..." : "Сформировать ZIP"}
                </button>

                {state.downloadId && (
                    <button className="btn btn-success" onClick={() => onOpen()}>
                        Показать файл
                    </button>
                )}

                {state.error && <div className="text-danger mt-2">{state.error}</div>}
            </div>

            <div className="col-md-6">
                <label className="form-label">Отчет</label>
                <textarea
                    className="form-control"
                    rows={14}
                    readOnly
                    value={state.report}
                />
            </div>
        </div>
    );
}
