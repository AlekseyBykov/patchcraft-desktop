import {useState} from "react";
import {Tab, Tabs} from "../../tabs/Tabs";
import {createMicroTaskState} from "./MicroTaskState";

import {MicroTaskZipPanel} from "./panels/MicroTaskZipPanel";
import {MicroTaskMessagePanel} from "./panels/MicroTaskMessagePanel";

import {MicroTaskImpactPanel} from "./panels/MicroTaskImpactPanel";
import {
    analyzeImpactByCommitsAction,
    buildMicroTaskMessageAction,
    buildMicroTaskZipAction,
    revealMicroTaskZipAction,
    sendMicroTaskMessageToChatAction
} from "./MicroTaskActions";

export function MicroTaskPage() {
    const [state, setState] = useState(createMicroTaskState());

    return (
        <>
            <h3 className="mt-3">Микро по задаче</h3>

            <Tabs
                active={state.activeTab}
                onChange={(tab) => setState({...state, activeTab: tab})}
            >
                <Tab name="zip" label="ZIP">
                    <MicroTaskZipPanel
                        state={state.zip}
                        onChange={(zip) => setState({...state, zip})}
                        onBuild={(zip) => buildMicroTaskZipAction(zip, setState)}
                        onOpen={() => revealMicroTaskZipAction(state.zip.downloadId)}
                    />
                </Tab>

                <Tab name="impact" label="Impact">
                    <MicroTaskImpactPanel
                        state={state.impact}
                        onChange={(impact) => setState({...state, impact})}
                        onAnalyze={() => analyzeImpactByCommitsAction(state, setState)}
                    />
                </Tab>

                <Tab name="message" label="Сообщение">
                    <MicroTaskMessagePanel
                        state={state.message}
                        onChange={(message) => setState({...state, message})}
                        onBuild={() => buildMicroTaskMessageAction(state.message, setState)}
                        onSend={() => sendMicroTaskMessageToChatAction(state.message)}
                    />
                </Tab>
            </Tabs>
        </>
    );
}
