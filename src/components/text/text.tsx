import {FontSize, FontWeight, LineHeight, TextAlign} from "../../enums/text.ts";
import styles from "./text.module.scss"
import {cn} from "../../utils/style-utils.ts";
import {CSSProperties, ReactNode} from "preact/compat";

interface Props {
    fontSize: FontSize
    fontWeight?: FontWeight
    textAlign?: TextAlign
    textAlignMobile?: TextAlign
    lineHeight?: LineHeight
    style?: CSSProperties
    children: ReactNode
}

export function Text(props: Props) {
    const {fontWeight, fontSize, textAlign, children, textAlignMobile, style, lineHeight} = props;

    const getFontSize = (fontSize: FontSize) => {
        switch (fontSize) {
            case FontSize.SBASE_12:
                return styles.fontSizeSBase
            case FontSize.BASE_14:
                return styles.fontSizeBase
            case FontSize.XS_16:
                return styles.fontSizeXs
            case FontSize.S_18:
                return styles.fontSizeS
            case FontSize.M_24:
                return styles.fontSizeM
            case FontSize.ML_28:
                return styles.fontSizeMl
            case FontSize.L_32:
                return styles.fontSizeL
            case FontSize.XL_40:
                return styles.fontSizeXl
            case FontSize.XXL_48:
                return styles.fontSizeXxl
        }
    }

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

    return <p
        className={cn(
            styles.text,
            getFontSize(fontSize),
            textAlign && getTextAlign(textAlign, false),
            textAlignMobile && getTextAlign(textAlignMobile, true)
        )}
        style={{fontWeight: fontWeight, lineHeight: lineHeight ?? LineHeight.NORMAL, ...style}}>
        {children}
    </p>
}
