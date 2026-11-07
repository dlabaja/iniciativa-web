// export

import {ListType} from "../../enums/list.ts";
import {ReactNode} from "preact/compat";
import styles from "./list.module.scss"

export interface IListProps {
    type: ListType
    children: ReactNode
}

export function List(props: IListProps) {
    const {type, children} = props;
    
    const Elem = type;

    return <Elem className={styles.list}>
        {children}
    </Elem>
}