export function MicroPatchNexusPanel({state, zip, onChange, onPublish}) {
    const canPublish = !!state.file;

    return (
        <div className="mt-4">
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
                <label className="form-label">Repository</label>
                <input className="form-control bg-light" value="patch" readOnly/>
            </div>

            <div className="mb-3">
                <label className="form-label">Group</label>
                <input className="form-control bg-light" value="VERSION_70" readOnly/>
            </div>

            <div className="mb-3">
                <label className="form-label">Artifact</label>
                <input className="form-control bg-light" value="m" readOnly/>
            </div>

            <div className="mb-3">
                <label className="form-label">ZIP-файл микропатча</label>
                <input
                    type="file"
                    className="form-control"
                    accept=".zip"
                    onChange={(e) => onChange({...state, file: e.target.files[0]})}
                />
            </div>

            <button
                className="btn btn-primary mb-3"
                disabled={state.loading || !state.version.trim() || !state.file}
                onClick={onPublish}
            >
                {state.loading ? "Публикация..." : "Опубликовать в Nexus"}
            </button>

            <textarea
                className="form-control"
                rows={5}
                readOnly
                value={state.result}
                placeholder="Результат публикации будет показан здесь"
            />
        </div>
    );
}
