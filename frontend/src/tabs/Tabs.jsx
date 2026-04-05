export function Tabs({active, onChange, children}) {
    const tabs = Array.isArray(children) ? children : [children];
    const activeTab = tabs.find((tab) => tab.props.name === active);

    return (
        <>
            <ul className="nav nav-tabs mt-3">
                {tabs.map((tab) => (
                    <li key={tab.props.name} className="nav-item">
                        <button
                            className={
                                "nav-link" + (tab.props.name === active ? " active" : "")
                            }
                            onClick={() => onChange(tab.props.name)}
                        >
                            {tab.props.label}
                        </button>
                    </li>
                ))}
            </ul>

            <div className="mt-4">{activeTab}</div>
        </>
    );
}

export function Tab({children}) {
    return children;
}
