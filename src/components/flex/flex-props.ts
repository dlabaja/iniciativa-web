import {AlignItems, Element, FlexGap, JustifyContent} from "../../enums/flex.ts";
import {CSSProperties, ReactNode} from "preact/compat";

export interface IFlexProps {
    alignItems?: AlignItems
    mobileAlignItems?: AlignItems
    justifyContent?: JustifyContent
    mobileJustifyContent?: JustifyContent
    grow?: boolean
    fullWidth?: boolean
    style?: CSSProperties
    element?: Element
    children: ReactNode
}

export interface IFlexLayoutProps extends IFlexProps {
    gap?: FlexGap
    mobileGap?: FlexGap
    responsive?: boolean
    wrap?: boolean
}