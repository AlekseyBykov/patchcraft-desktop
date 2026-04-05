import {useState} from "react";
import {Tab, Tabs} from "../../tabs/Tabs";
import {createMicroPatchState} from "./MicroPatchState";

import {MicroPatchAnalysisPanel} from "./panels/MicroPatchAnalysisPanel";

import {MicroPatchImpactPanel} from "./panels/MicroPatchImpactPanel";
import {
    analyzeImpactByCommitsAction,
    analyzeMicroPatchVersionAction,
    buildMicroPatchMessageAction,
    buildMicroPatchZipAction,
    fetchMicroPatchTagsAction,
    publishMicroPatchToNexusAction,
    revealMicroPatchZipAction,
    sendMicroPatchMessageToTeamsAction
} from "./MicroPatchActions";

import {MicroPatchZipPanel} from "./panels/MicroPatchZipPanel";
import {MicroPatchMessagePanel} from "./panels/MicroPatchMessagePanel";
import {MicroPatchNexusPanel} from "./panels/MicroPatchNexusPanel";

export function MicroPatchPage() {
    const [state, setState] = useState(createMicroPatchState());

    async function analyzeVersion() {
        await analyzeMicroPatchVersionAction(state, setState);
    }

    async function fetchTags() {
        await fetchMicroPatchTagsAction(state, setState);
    }

    async function buildZip() {
        await buildMicroPatchZipAction(state, setState);
    }

    async function openZip() {
        await revealMicroPatchZipAction(state);
    }

    async function publishToNexus() {
        await publishMicroPatchToNexusAction(state, setState);
    }

    async function buildMessage() {
        await buildMicroPatchMessageAction(state, setState);
    }

    async function sendMessage() {
        await sendMicroPatchMessageToTeamsAction(state);
        alert("Отправлено в Teams");
    }

    return (
        <>
            <h3 className="mt-4">Микропатчи</h3>

            <Tabs
                active={state.activeTab}
                onChange={(tab) => setState({...state, activeTab: tab})}
            >
                <Tab name="analysis" label="Анализ">
                    <MicroPatchAnalysisPanel
                        state={state.analysis}
                        onChange={(analysis) => setState({...state, analysis})}
                        onAnalyze={analyzeVersion}
                        onFetchTags={fetchTags}
                    />
                </Tab>

                <Tab name="impact" label="Impact">
                    <MicroPatchImpactPanel
                        state={state.impact}
                        onChange={(impact) => setState({...state, impact})}
                        onAnalyze={() => analyzeImpactByCommitsAction(state, setState)}
                    />
                </Tab>

                <Tab name="zip" label="ZIP">
                    <MicroPatchZipPanel
                        state={state.zip}
                        onChange={(zip) => setState({...state, zip})}
                        onBuild={buildZip}
                        onOpen={openZip}
                    />
                </Tab>

                <Tab name="message" label="Сообщение">
                    <MicroPatchMessagePanel
                        state={state.message}
                        onChange={(message) => setState({...state, message})}
                        onBuild={buildMessage}
                        onSend={sendMessage}
                    />
                </Tab>

                <Tab name="nexus" label="Nexus">
                    <MicroPatchNexusPanel
                        state={state.nexus}
                        onChange={(nexus) => setState({...state, nexus})}
                        onPublish={publishToNexus}
                    />
                </Tab>

                <Tab name="doc" label="Doc">
                    <MicroPatchDocPanel/>
                </Tab>
            </Tabs>
        </>
    );
}
