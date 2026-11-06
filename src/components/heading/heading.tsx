// export

import {TextAlign} from "../../enums/text.ts";
import styles from "./heading.module.scss"
import {cn} from "../../utils/style-utils.ts";

export interface IHeadingProps {
    text: string
    level: 1 | 2 | 3 | 4 | 5| 6
    textAlign?: TextAlign
}

export function Heading(props: IHeadingProps) {
    const {textAlign, text, level} = props;
    const Tag: any = `h${level}`;

    return <Tag
        className={cn(
        styles.heading,
    )}
        style={{
        textAlign: textAlign
    }}>
        {text}
    </Tag>
}
