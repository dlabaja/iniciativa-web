import {AlignItems, FlexGap, JustifyContent} from "../../enums/flex.ts";
import {CSSProperties, ReactNode} from "preact/compat";

export interface IFlexItemProps {
    alignItems?: AlignItems
    mobileAlignItems?: AlignItems
    justifyContent?: JustifyContent
    mobileJustifyContent?: JustifyContent
    grow?: boolean
    fullWidth?: boolean
    style?: CSSProperties
    children: ReactNode
}

export interface IFlexLayoutProps extends IFlexItemProps {
    gap: FlexGap
    mobileGap?: FlexGap
    responsive?: boolean
    wrap?: boolean
}