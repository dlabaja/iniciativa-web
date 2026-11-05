import {AlignItems, FlexGap, JustifyContent} from "../../enums/flex.ts";

export interface IFlexProps {
    gap: FlexGap
    mobileGap?: FlexGap
    alignItems?: AlignItems
    mobileAlignItems?: AlignItems
    justifyContent?: JustifyContent
    mobileJustifyContent?: JustifyContent
    responsive?: boolean
    wrap?: boolean
    grow?: boolean
}