import {useState} from "react";

import {Layout} from "./Layout";
import {Tab, Tabs} from "../tabs/Tabs";

import {AppPatchPage} from "../pages/AppPatch/AppPatchPage";
import {MicroPatchPage} from "../pages/MicroPatch/MicroPatchPage";
import {MicroTaskPage} from "../pages/MicroTask/MicroTaskPage";

export function App() {
    const [section, setSection] = useState("app");

    return (
        <Layout>
            <Tabs active={section} onChange={setSection}>
                <Tab name="app" label="Прикладные патчи">
                    <AppPatchPage/>
                </Tab>

                <Tab name="micro" label="Микропатчи">
                    <MicroPatchPage/>
                </Tab>

                <Tab name="task" label="Микро по задаче">
                    <MicroTaskPage/>
                </Tab>
            </Tabs>
        </Layout>
    );
}
