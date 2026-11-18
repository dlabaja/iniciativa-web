import {FlexColumn} from '../flex/flex-column.tsx';
import {AlignItems, FlexGap} from "../../enums/flex.ts";
import {CalendarHeader} from './calendar-header.tsx';
import {CalendarMonth} from './calendar-month.tsx';
import {useState} from "preact/hooks";
import {addMonths, startOfMonth} from "date-fns";
import {CollectionEntry} from "astro:content";
import styles from "./calendar.module.scss"

interface Props {
    startDate: Date,
    events: CollectionEntry<"events">[],
    onEventClick: (event: CollectionEntry<"events">[]) => void,
    selectedEvent?: CollectionEntry<"events">
}

export function Calendar(props: Props) {
    const {events, onEventClick, selectedEvent} = props;
    const [date, setDate] = useState(props.startDate);

    const onDateChange = (monthCount: number) => {
        setDate(addMonths(date, monthCount))
    }

    return <div class={styles.container}>
        <FlexColumn alignItems={AlignItems.CENTER}>
            <CalendarHeader date={date} monthCount={1} onDateChange={onDateChange}/>
            <CalendarMonth 
                startOfMonth={startOfMonth(date)} 
                events={events}
                selectedEvent={selectedEvent}
                onEventClick={onEventClick}
            />
        </FlexColumn>
    </div>
}

