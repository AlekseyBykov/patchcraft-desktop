export function MicroTaskMessagePanel({
                                          state,
                                          onChange,
                                          onBuild,
                                          onSend,
                                      }) {
    return (
        <div className="row mt-4">
            {/* Левая колонка — ввод */}
            <div className="col-md-6">
                <div className="mb-3">
                    <label className="form-label">Версия патча</label>
                    <input
                        className="form-control"
                        value={state.version}
                        onChange={(e) => onChange({...state, version: e.target.value})}
                        placeholder="..."
                    />
                </div>

                <div className="mb-3">
                    <label className="form-label">Задачи</label>
                    <textarea
                        className="form-control"
                        rows={6}
                        placeholder="..."
                        value={state.issues}
                        onChange={(e) => onChange({...state, issues: e.target.value})}
                    />

                    <div className="mb-3">
                        <label className="form-label">Установить на</label>
                        <select
                            className="form-select"
                            value={state.installTarget}
                            onChange={(e) =>
                                onChange({...state, installTarget: e.target.value})
                            }
                        >
                            <option value="TARGET_1">TARGET_1</option>
                            <option value="TARGET_2">TARGET_2</option>
                            <option value="TARGET_1_2">TARGET_1 и TARGET_2</option>
                        </select>
                    </div>

                    <div className="form-check mb-3">
                        <input
                            className="form-check-input"
                            type="checkbox"
                            checked={state.includeSqlStep}
                            onChange={(e) =>
                                onChange({...state, includeSqlStep: e.target.checked})
                            }
                        />
                        <label className="form-check-label">Есть SQL-скрипт</label>
                    </div>
                </div>

                <div className="d-flex gap-2">
                    <button
                        className="btn btn-primary"
                        onClick={onBuild}
                        disabled={!state.issues.trim()}
                    >
                        Сформировать сообщение
                    </button>

                    <button
                        className="btn btn-success"
                        onClick={onSend}
                        disabled={!state.result}
                    >
                        Отправить в чат
                    </button>
                </div>
            </div>

            {/* Правая колонка — результат */}
            <div className="col-md-6">
                <label className="form-label">Сообщение</label>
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
