import {AlignItems, FlexGap, JustifyContent} from "../../enums/flex.ts";
import CSSProperties = astroHTML.JSX.CSSProperties;

export interface IFlexItemProps {
    alignItems?: AlignItems
    mobileAlignItems?: AlignItems
    justifyContent?: JustifyContent
    mobileJustifyContent?: JustifyContent
    grow?: boolean
    fullWidth?: boolean
    style?: CSSProperties
}

export interface IFlexLayoutProps extends IFlexItemProps {
    gap: FlexGap
    mobileGap?: FlexGap
    responsive?: boolean
    wrap?: boolean
}