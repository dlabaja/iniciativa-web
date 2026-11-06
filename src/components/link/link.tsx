// export

import {Route} from "../../router/route.ts";
import styles from "./link.module.scss"
import {ReactNode} from "preact/compat";

export interface ILinkProps {
	route: Route | string
    children: ReactNode
}

export function Link(props: ILinkProps) {
    const {route, children} = props;

    return <a href={route} class={styles.link}>
        {children}
    </a>   
}