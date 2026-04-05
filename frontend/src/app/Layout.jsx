export function Layout({children}) {
    return (
        <>
            <nav className="navbar navbar-dark bg-dark">
                <div className="container-fluid">
                    <span className="navbar-brand">PatchCraft Desktop v2.0.0</span>
                </div>
            </nav>

            <div className="container mt-3">{children}</div>
        </>
    );
}
