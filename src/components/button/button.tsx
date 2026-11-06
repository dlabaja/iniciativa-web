import styles from "./button.module.scss"

interface Props {
    text: string;
}

export function Button(props: Props) {
    const {text} = props;

    return <button class={styles.button}>
        {text}
    </button>
}