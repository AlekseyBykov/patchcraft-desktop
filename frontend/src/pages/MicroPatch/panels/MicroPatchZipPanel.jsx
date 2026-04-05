export function MicroPatchZipPanel({state, onChange, onBuild, onOpen}) {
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
                    <label className="form-label">Итоговая версия</label>
                    <input
                        className="form-control"
                        value={state.finalVersion}
                        onChange={(e) =>
                            onChange({...state, finalVersion: e.target.value})
                        }
                        placeholder="..."
                    />
                </div>

                <div className="mb-3">
                    <label className="form-label">Дата / время</label>
                    <input
                        type="datetime-local"
                        className="form-control"
                        value={state.dateTime}
                        onChange={(e) => onChange({...state, dateTime: e.target.value})}
                    />
                </div>

                <div className="mb-3">
                    <label className="form-label">Версия ядра</label>
                    <input
                        className="form-control bg-light"
                        value={state.coreVersion}
                        onChange={(e) =>
                            onChange({...state, coreVersion: e.target.value})
                        }
                        placeholder="..."
                        readOnly
                    />
                </div>

                <div className="mb-3">
                    <label className="form-label">Прототип ZIP</label>
                    <input
                        type="file"
                        className="form-control"
                        onChange={(e) => onChange({...state, zipFile: e.target.files[0]})}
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
                    <button className="btn btn-success" onClick={onOpen}>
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
                    value={state.result}
                />
            </div>
        </div>
    );
}
