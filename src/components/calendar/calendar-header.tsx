import {AlignItems, FlexGap, JustifyContent} from "../../enums/flex.ts";
import {Button} from "../button/button.tsx";
import {Text} from "../text/text.tsx";
import {FontSize} from "../../enums/text.ts";
import {FlexRow} from '../flex/flex-row.tsx';

interface Props {
    date: Date
    monthCount: number
}

export function CalendarHeader(props: Props) {
    const {date, monthCount} = props;

    return <FlexRow gap={FlexGap.SMALLEST_4} justifyContent={JustifyContent.SPACE_BETWEEN} alignItems={AlignItems.CENTER}>
        <Button text="<-"/>
        <Text fontSize={FontSize.L_32}>
            {new Intl.DateTimeFormat("cs-CZ", {
                month: "long",
                year: "numeric"
            }).format(date)}
        </Text>
        <Button text="->"/>
    </FlexRow>   
}
