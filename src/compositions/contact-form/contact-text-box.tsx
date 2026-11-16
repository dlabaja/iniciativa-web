import {TextBox} from "../../components/input/text-box/text-box.tsx";
import {px} from "../../utils/style-utils.ts";
import {Button} from "../../components/button/button.tsx";
import {FlexRow} from "../../components/flex/flex-row.tsx";
import {ButtonType} from "../../enums/button-type.ts";
import {FontSize, LineHeight} from "../../enums/text.ts";
import {Text} from "../../components/text/text.tsx";
import {FlexGap} from "../../enums/flex.ts";

export function ContactTextBox() {
    const sendMessage = (message: string) => {
        const webhookUrl = "https://discord.com/api/webhooks/1568610689310924920/WfUEdfOx0_WN4ecVE3B1esLyM2a3teskUbcozlJeJLq7Eq14dQ5QpyXnzpbHI0ZPoMbp";
        fetch(webhookUrl, {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify({content: message}),
        });
    }

    return <FlexRow gap={FlexGap.TINY_8} style={{maxWidth: px(400)}} fullWidth>
        <TextBox
            name="contact-form"
            placeholder="Tvůj email/instagram/fax?"
        />
        <Button
            onClick={() => {
                const inputElement = document.getElementById("contact-form") as HTMLInputElement;
                if (!inputElement || !inputElement.value) {
                    return
                }
                sendMessage(inputElement.value)
                inputElement.value = "";
            }}
            type={ButtonType.NORMAL}
        >
            <div style={{padding: "0 8px"}}>
                <Text fontSize={FontSize.S_18} lineHeight={LineHeight.SMALL}>
                    Odeslat
                </Text>
            </div>
        </Button>
    </FlexRow>
}