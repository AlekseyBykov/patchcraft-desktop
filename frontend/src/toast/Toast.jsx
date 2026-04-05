export function Toast({toast}) {
    if (!toast) {
        return null;
    }

    const bg =
        toast.type === "success"
            ? "bg-success"
            : toast.type === "error"
                ? "bg-danger"
                : "bg-secondary";

    return (
        <div
            className={`toast show position-fixed bottom-0 end-0 m-3 text-white ${bg}`}
            style={{zIndex: 9999}}
        >
            <div className="toast-body">{toast.message}</div>
        </div>
    );
}
