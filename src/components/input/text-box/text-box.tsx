import {FlexRow} from "../../flex/flex-row.tsx";
import {FlexGap} from "../../../enums/flex.ts";
import {Button} from "../../button/button.tsx";
import styles from "./text-box.module.scss"

export interface ITextBoxProps {
    name: string
    onButtonClick: (inputValue: string) => void
    buttonText: string
    placeholder?: string
}

export function TextBox(props: ITextBoxProps) {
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
            text={buttonText} 
            onClick={() => {
                const inputElement = document.getElementById(name) as HTMLInputElement;
                if (!inputElement || !inputElement.value) {
                    return
                }
                console.log(onButtonClick)
                onButtonClick(inputElement.value);
                inputElement.value = "";
            }}
        />
    </FlexRow>
}