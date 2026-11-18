import {Text} from "../text/text.tsx";
import {FontSize, FontWeight, LineHeight, TextAlign} from "../../enums/text.ts";
import {FlexItem} from "../flex/flex-item.tsx";
import {AlignItems} from "../../enums/flex.ts";
import styles from "./calendar.module.scss"
import {CollectionEntry} from "astro:content";
import {getDate} from "date-fns";
import {cn} from "../../utils/style-utils.ts";
import bg1 from "../../assets/calendar/event-highlight-1.webp"
import bg2 from "../../assets/calendar/event-highlight-2.webp"
import bg3 from "../../assets/calendar/event-highlight-3.webp"

interface Props {
    date: Date,
    grayed: boolean,
    events: CollectionEntry<"events">[],
    onEventClick: (event: CollectionEntry<"events">[]) => void,
    sunday: boolean,
    selectedEvent?: CollectionEntry<"events">
}

const backgrounds = [bg1, bg2, bg3];

export function CalendarDay(props: Props) {
    const {grayed, events, sunday} = props;

    return <FlexItem alignItems={AlignItems.CENTER}>
        <div
            class={cn(styles.day, grayed && styles.grayed, !sunday && styles.dayBorder)}
        >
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
        lineHeight={LineHeight.SMALL}
    >
        {day}
    </Text>
}

function CalendarDayButton(props: Props) {
    const {events, onEventClick, selectedEvent} = props;

    const hash = (events[0]?.data.title.length || 0) + events[0].data.start.getDate();
    const bg = backgrounds[hash % backgrounds.length];
    const isRed = selectedEvent && events.includes(selectedEvent)
    const isOrange = isRed && events.length > 1

    return <>
        <button
            class={styles.dayButton}
            onClick={() => onEventClick(events)}
        >
            <CalendarDayContent {...props}/>
        </button>
        <div
            className={cn(styles.dayBackground, isRed && styles.dayBackgroundSelected, isOrange && styles.dayBackgroundMoreEvents)}
            style={{maskImage: `url(${bg.src})`}}
        />
    </>
}


