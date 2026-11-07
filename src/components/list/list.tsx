import {ListType} from "../../enums/list.ts";
import {ReactNode} from "preact/compat";
import styles from "./list.module.scss"

interface Props {
    type: ListType
    children: ReactNode
}

export function List(props: Props) {
    const {type, children} = props;

    const Elem = type;

    return <Elem className={styles.list}>
        {children}
    </Elem>
}