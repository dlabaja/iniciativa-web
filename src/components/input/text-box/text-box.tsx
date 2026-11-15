import {FlexRow} from "../../flex/flex-row.tsx";
import {FlexGap} from "../../../enums/flex.ts";
import {Button} from "../../button/button.tsx";
import styles from "./text-box.module.scss"
import {ButtonType} from "../../../enums/button-type.ts";
import {Text} from "../../text/text.tsx";
import {FontSize} from "../../../enums/text.ts";

interface Props {
    name: string
    onButtonClick: (inputValue: string) => void
    buttonText: string
    placeholder?: string
}

export function TextBox(props: Props) {
    const {name, placeholder, buttonText, onButtonClick} = props;

    return <FlexRow gap={FlexGap.TINY_8} fullWidth>
        <input
            name={name}
            id={name}
            placeholder={placeholder}
            className={styles.textBox}
            type={"text"}
        />
        <Button
            onClick={() => {
                const inputElement = document.getElementById(name) as HTMLInputElement;
                if (!inputElement || !inputElement.value) {
                    return
                }
                console.log(onButtonClick)
                onButtonClick(inputElement.value);
                inputElement.value = "";
            }}
            type={ButtonType.NORMAL}
        >
            <Text fontSize={FontSize.XS_16}>
                {buttonText}
            </Text>
        </Button>
    </FlexRow>
}