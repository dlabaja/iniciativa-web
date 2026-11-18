import {TextAlign, TextColor} from "../../enums/text.ts";
import styles from "./heading.module.scss"
import {cn} from "../../utils/style-utils.ts";

interface Props {
    text: string
    level: 1 | 2 | 3 | 4 | 5 | 6
    textAlign?: TextAlign
    textAlignMobile?: TextAlign
    textColor?: TextColor
}

export function Heading(props: Props) {
    const {textAlign, text, level, textAlignMobile, textColor} = props;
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

    const getTextColor = (color: TextColor) => {
        switch (color) {
            case TextColor.DEFAULT:
                return styles.colorDefault;
            case TextColor.WHITE:
                return styles.colorWhite;
        }
    }

    return <Tag
        className={cn(
            styles.heading,
            textAlign && getTextAlign(textAlign, false),
            textAlignMobile && getTextAlign(textAlignMobile, true),
            getTextColor(textColor ?? TextColor.DEFAULT)
        )}
        style={{
            textAlign: textAlign
        }}>
        {text}
    </Tag>
}
