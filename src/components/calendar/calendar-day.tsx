import {Text} from "../text/text.tsx";
import {FontSize, TextAlign} from "../../enums/text.ts";
import {FlexItem} from "../flex/flex-item.tsx";
import {AlignItems} from "../../enums/flex.ts";
import styles from "./calendar.module.scss"
import {CollectionEntry} from "astro:content";
import {getDate, getISODay} from "date-fns";
import {Button} from "../button/button.tsx";
import {cn} from "../../utils/style-utils.ts";

interface Props {
    date: Date
    grayed: boolean
    events: CollectionEntry<"events">[]
    onEventClick: (event: CollectionEntry<"events">[]) => void
}

export function CalendarDay(props: Props) {
    const {date, grayed, events, onEventClick} = props;
    const day = getDate(date);
    const content = events.length > 0
        ? <button onClick={() => {
            onEventClick(events);
        }}>{day.toString()}</button>
        : day;

    return <FlexItem alignItems={AlignItems.CENTER}>
        <div class={cn(styles.day, grayed && styles.grayed)}>
            <Text fontSize={FontSize.S_18} textAlign={TextAlign.CENTER}>
                {content}
            </Text>
        </div>
    </FlexItem>
}
 


