export function MicroPatchMessagePanel({
                                           state,
                                           onChange,
                                           onBuild,
                                           onSend,
                                       }) {
    return (
        <div className="row mt-4">
            {/* Левая колонка */}
            <div className="col-md-6">
                <div className="mb-3">
                    <label className="form-label">Версия микропатча</label>
                    <input
                        className="form-control"
                        value={state.version}
                        onChange={(e) => onChange({...state, version: e.target.value})}
                        placeholder="..."
                    />
                </div>

                <div className="mb-3">
                    <label className="form-label">URL патча</label>
                    <input
                        className="form-control"
                        value={state.patchUrl}
                        onChange={(e) => onChange({...state, patchUrl: e.target.value})}
                        placeholder="https://your-jira/.../fix/...zip"
                    />
                </div>

                <div className="mb-3">
                    <label className="form-label">Установить на</label>
                    <select
                        className="form-select"
                        value={state.installTarget}
                        onChange={(e) =>
                            onChange({...state, installTarget: e.target.value})
                        }
                    >
                        <option>TARGET_1 и TARGET_2</option>
                        <option>TARGET_2</option>
                        <option>TARGET_1</option>
                    </select>
                </div>

                <div className="mb-3">
                    <label className="form-label">Задачи</label>
                    <textarea
                        className="form-control"
                        rows={4}
                        value={state.tasks}
                        onChange={(e) => onChange({...state, tasks: e.target.value})}
                        placeholder="..."
                    />
                </div>

                <div className="d-flex gap-2 mt-3">
                    <button
                        className="btn btn-primary"
                        disabled={state.loading}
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
            </div>

            {/* Правая колонка */}
            <div className="col-md-6">
                <label className="form-label">Итоговое сообщение</label>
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
