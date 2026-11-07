// export

import styles from "./button.module.scss"

export interface IButtonProps {
    text: string;
    onClick: () => void
}

export function Button(props: IButtonProps) {
    const {text, onClick} = props;

    return <button
        class={styles.button}
        onClick={() => onClick()}
    >
        {text}
    </button>
}