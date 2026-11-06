// export

import {Route} from "../../router/route.ts";
import styles from "./link.module.scss"
import {ReactNode} from "preact/compat";

export interface ILinkProps {
	route: Route | string
    mail?: boolean
    children: ReactNode
}

export function Link(props: ILinkProps) {
    const {route, children, mail} = props;
    const href = mail ? `mailto:${route}` : route;

    return <a href={href} class={styles.link}>
        {children}
    </a>   
}