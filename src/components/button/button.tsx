import styles from "./button.module.scss"
import {ButtonType} from "../../enums/button-type.ts";
import {cn} from "../../utils/style-utils.ts";
import {ReactNode} from "preact/compat";

interface Props {
    onClick: () => void
    type: ButtonType
    fullWidth?: boolean
    children: ReactNode
}

export function Button(props: Props) {
    const {onClick, type, children, fullWidth} = props;

    const getType = (type: ButtonType) => {
        switch (type) {
            case ButtonType.NORMAL:
                return styles.normal;
            case ButtonType.TRANSPARENT:
                return styles.transparent;
        }
    }
    
    return <button
        className={cn(
            styles.button,  
            getType(type),
            fullWidth && styles.fullWidth)}
        onClick={() => onClick()}
    >
        {children}
    </button>
}