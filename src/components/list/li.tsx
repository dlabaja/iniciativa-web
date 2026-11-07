// export

import {ReactNode} from "preact/compat";

export interface ILiProps {
    children: ReactNode
}

export function Li(props: ILiProps) {
    const {children} = props;
    
    return <li>{children}</li>
}
