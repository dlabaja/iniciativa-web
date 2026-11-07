import styles from "./small.module.scss"

interface Props {
    text: string
}

export function Small(props: Props) {
    const {text} = props;
    
    return <small className={styles.small}>
        {text}
    </small>
}