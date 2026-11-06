// export

import {FontWeight, FontSize, TextAlign} from "../../enums/text.ts";
import styles from "./text.module.scss"
import {cn} from "../../utils/style-utils.ts";
import {ReactNode} from "preact/compat";

export interface ITextProps {
    fontSize: FontSize
    fontWeight?: FontWeight
    textAlign?: TextAlign
    children: ReactNode
}

export function Text(props: ITextProps) {
    const {fontWeight, fontSize, textAlign, children} = props;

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

    return <p className={cn(
        styles.text,
        getFontSize(fontSize)
    )}
       style={{
           fontWeight: fontWeight,
           textAlign: textAlign
       }}>
        {children}
    </p>
}
