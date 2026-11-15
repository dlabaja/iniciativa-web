import {Text} from "../text/text.tsx";
import {FontSize, FontWeight, LineHeight, TextAlign} from "../../enums/text.ts";
import {FlexItem} from "../flex/flex-item.tsx";
import {AlignItems} from "../../enums/flex.ts";
import styles from "./calendar.module.scss"
import {CollectionEntry} from "astro:content";
import {getDate} from "date-fns";
import {cn} from "../../utils/style-utils.ts";

interface Props {
    date: Date
    grayed: boolean
    events: CollectionEntry<"events">[]
    onEventClick: (event: CollectionEntry<"events">[]) => void
    sunday: boolean
}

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

function CalendarDayContent(props: Props & {fg?: string}) {
    const {date, grayed, fg} = props;
    const day = getDate(date);

    return <Text
        fontSize={FontSize.M_24}
        fontWeight={grayed ? FontWeight.REGULAR : FontWeight.SEMIBOLD}
        textAlign={TextAlign.CENTER}
        lineHeight={LineHeight.SMALL}
        style={{color: fg}}
    >
        {day}
    </Text>
}

function CalendarDayButton(props: Props) {
    const {events, onEventClick} = props;
    
    const colors = [
        {bg: '#1E3A5F', fg: '#93C5FD'},
        {bg: '#143822', fg: '#86EFAC'},
        {bg: '#3B1C5C', fg: '#D8B4FE'},
        {bg: '#4A2211', fg: '#FDBA74'},
        {bg: '#692238', fg: '#F9A8D4'},
        {bg: '#0B324A', fg: '#7DD3FC'},
        {bg: '#93570a', fg: '#FDE047'},
        {bg: '#1E293B', fg: '#CBD5E1'}
    ];

    const hash = (events[0]?.data.title.length || 0) + events[0].data.start.getDate();
    const color = colors[hash % colors.length];
    
    return <button
        class={styles.dayButton}
        onClick={() => onEventClick(events)}
        style={{background: color.bg}}
    >
        <CalendarDayContent {...props} fg={color.fg}/>
    </button>
}


