// client

import {FlexColumn} from '../flex/flex-column.tsx';
import {AlignItems, FlexGap} from "../../enums/flex.ts";
import {CalendarHeader} from './calendar-header.tsx';
import {CalendarMonth} from './calendar-month.tsx';
import {useState} from "preact/hooks";
import {addMonths, startOfMonth} from "date-fns";
import {CollectionEntry} from "astro:content";

export interface ICalendarProps {
    startDate: Date
    events: CollectionEntry<"events">[]
    onEventClick: (event: CollectionEntry<"events">[]) => void
}

export function Calendar(props: ICalendarProps) {
    const [date, setDate] = useState(props.startDate);
    const {events, onEventClick} = props;
    
    const onDateChange = (monthCount: number) => {
        setDate(addMonths(date, monthCount))
    }

    return <FlexColumn gap={FlexGap.TINY_8} alignItems={AlignItems.CENTER}>
        <CalendarHeader date={date} monthCount={1} onDateChange={onDateChange}/>
        <CalendarMonth startOfMonth={startOfMonth(date)} events={events} onEventClick={onEventClick}/>
    </FlexColumn>
}

