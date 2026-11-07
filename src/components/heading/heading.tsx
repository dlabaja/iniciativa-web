// export

import {TextAlign} from "../../enums/text.ts";
import styles from "./heading.module.scss"
import {cn} from "../../utils/style-utils.ts";

export interface IHeadingProps {
    text: string
    level: 1 | 2 | 3 | 4 | 5 | 6
    textAlign?: TextAlign
    textAlignMobile?: TextAlign
}

export function Heading(props: IHeadingProps) {
    const {textAlign, text, level, textAlignMobile} = props;
    const Tag: any = `h${level}`;

    const getTextAlign = (textAlign: TextAlign, isMobile: boolean) => {
        const prefix = isMobile ? "mobile-" : "";

        switch (textAlign) {
            case TextAlign.START:
                return styles[`${prefix}align-start`]
            case TextAlign.CENTER:
                return styles[`${prefix}align-center`]
            case TextAlign.END:
                return styles[`${prefix}align-end`]
        }
    }

    return <Tag
        className={cn(
            styles.heading,
            textAlign && getTextAlign(textAlign, false),
            textAlignMobile && getTextAlign(textAlignMobile, true)
        )}
        style={{
            textAlign: textAlign
        }}>
        {text}
    </Tag>
}
