import styles from "./button.module.scss"

interface Props {
    text: string;
    onClick: () => void
}

export function Button(props: Props) {
    const {text, onClick} = props;

    return <button
        class={styles.button}
        onClick={() => onClick()}
    >
        {text}
    </button>
}