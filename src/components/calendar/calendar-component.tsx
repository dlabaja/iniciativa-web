import {FlexColumn} from '../flex/flex-column.tsx';
import {AlignItems, FlexGap} from "../../enums/flex.ts";
import {CalendarHeader} from './calendar-header.tsx';
import {CalendarMonth} from './calendar-month.tsx';
import {useState} from "preact/hooks";
import {ICalendarProps} from "./calendar-props.ts";
import {addMonths, getMonth, getYear, startOfMonth} from "date-fns";

export function CalendarComponent(props: ICalendarProps) {
    const [date, setDate] = useState(props.startDate);
    const {events} = props;
    
    const onDateChange = (monthCount: number) => {
        setDate(addMonths(date, monthCount))
    }

    return <FlexColumn gap={FlexGap.TINY_8} alignItems={AlignItems.CENTER}>
        <CalendarHeader date={date} monthCount={1} onDateChange={onDateChange}/>
        <CalendarMonth startOfMonth={startOfMonth(date)} events={events}/>
    </FlexColumn>
}

