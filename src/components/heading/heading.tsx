// export

import {TextAlign} from "../../enums/text.ts";
import styles from "./heading.module.scss"
import {cn} from "../../utils/style-utils.ts";
import {ReactNode} from "preact/compat";

export interface IHeadingProps {
    level: 1 | 2 | 3 | 4 | 5| 6
    textAlign?: TextAlign
    children: ReactNode
}

export function Heading(props: IHeadingProps) {
    const {textAlign, children, level} = props;
    const Tag: any = `h${level}`;

    return <Tag
        className={cn(
        styles.heading,
    )}
        style={{
        textAlign: textAlign
    }}>
        {children}
    </Tag>
}
