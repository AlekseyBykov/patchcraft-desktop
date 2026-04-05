import {useState} from "react";
import {createAppPatchState} from "./AppPatchState";
import {Tab, Tabs} from "../../tabs/Tabs";

import {AppPatchLetterPanel} from "./panels/AppPatchLetterPanel";
import {AppPatchMessagePanel} from "./panels/AppPatchMessagePanel";

import {
    buildLetterAction,
    buildMessageAction,
    sendLetterEmailAction,
    sendMessageToMatrixAction,
} from "./AppPatchActions";

export function AppPatchPage() {
    const [state, setState] = useState(createAppPatchState());

    async function buildLetter() {
        await buildLetterAction(state, setState);
    }

    async function sendLetter() {
        try {
            await sendLetterEmailAction(state);
            alert("Email отправлен");
        } catch (e) {
            alert(e.message);
        }
    }

    async function buildMessage() {
        await buildMessageAction(state, setState);
    }

    async function sendMessage() {
        await sendMessageToMatrixAction(state);
        alert("Сообщение отправлено в Matrix Room");
    }

    return (
        <>
            <h3 className="mt-4">Прикладные патчи</h3>

            <Tabs
                active={state.activeTab}
                onChange={(tab) => setState({...state, activeTab: tab})}
            >
                <Tab name="letter" label="Письмо">
                    <AppPatchLetterPanel
                        state={state.letter}
                        onChange={(letter) => setState({...state, letter})}
                        onBuild={buildLetter}
                        onSend={sendLetter}
                    />
                </Tab>

                <Tab name="chat" label="Сообщение">
                    <AppPatchMessagePanel
                        state={state.chat}
                        onChange={(chat) => setState({...state, chat})}
                        onBuild={buildMessage}
                        onSend={sendMessage}
                    />
                </Tab>
            </Tabs>
        </>
    );
}
