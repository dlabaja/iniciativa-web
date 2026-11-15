import {Text} from "../text/text.tsx";
import {FontSize, FontWeight, TextAlign} from "../../enums/text.ts";
import {FlexItem} from "../flex/flex-item.tsx";
import {AlignItems, JustifyContent} from "../../enums/flex.ts";
import styles from "./calendar.module.scss"
import {CollectionEntry} from "astro:content";
import {getDate} from "date-fns";
import {cn} from "../../utils/style-utils.ts";
import {Button} from "../button/button.tsx";
import {ButtonType} from "../../enums/button-type.ts";

interface Props {
    date: Date
    grayed: boolean
    events: CollectionEntry<"events">[]
    onEventClick: (event: CollectionEntry<"events">[]) => void
    sunday: boolean
}

export function CalendarDay(props: Props) {
    const {date, grayed, events, onEventClick, sunday} = props;

    return <FlexItem alignItems={AlignItems.CENTER}>
        <div class={cn(styles.day, grayed && styles.grayed, !sunday && styles.dayBorder)}>
            {events.length > 0
                ? <CalendarDayButton {...props} />
                : <CalendarDayContent {...props}/>
            }
        </div>
    </FlexItem>
}

function CalendarDayContent(props: Props) {
    const {date, grayed} = props;
    const day = getDate(date);

    return <Text
        fontSize={FontSize.M_24}
        fontWeight={grayed ? FontWeight.REGULAR : FontWeight.SEMIBOLD}
        textAlign={TextAlign.CENTER}
    >
        {day}
    </Text>
}

function CalendarDayButton(props: Props) {
    const {date, grayed, events, onEventClick} = props;

    return <Button onClick={() => onEventClick(events)} type={ButtonType.TRANSPARENT} fullWidth={true}>
        <CalendarDayContent {...props}/>
    </Button>
}


