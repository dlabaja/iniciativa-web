import {TextBox} from "../../components/input/text-box/text-box.tsx";
import {FlexItem} from "../../components/flex/flex-item.tsx";
import {px} from "../../utils/style-utils.ts";

export function ContactTextBox() {
    const sendMessage = (message: string) => {
        const webhookUrl = "https://discord.com/api/webhooks/1568610689310924920/WfUEdfOx0_WN4ecVE3B1esLyM2a3teskUbcozlJeJLq7Eq14dQ5QpyXnzpbHI0ZPoMbp";
        fetch(webhookUrl, {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify({content: message}),
        });
    }

    return <FlexItem style={{maxWidth: px(400)}} fullWidth>
        <TextBox
            name="contact-form"
            buttonText="Odeslat"
            placeholder="Tvůj email/instagram/fax?"
            onButtonClick={(val) => {
                if (!val) {
                    return;
                }
                sendMessage(val)
            }}
        />
    </FlexItem>
}