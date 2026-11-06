import {FlexColumn} from '../flex/flex-column.tsx';
import {AlignItems, FlexGap} from "../../enums/flex.ts";
import {CalendarHeader} from './calendar-header.tsx';
import {CalendarMonth} from './calendar-month.tsx';
import {useState} from "preact/hooks";

interface Props {
    date: Date
}

export function Calendar(props: Props) {
    const [date, setDate] = useState(props.date);
    
    const onDateChange = (monthCount: number) => {
        // todo přepsat do datefns
        const _date = new Date(date.getTime());
        _date.setMonth(_date.getMonth() + monthCount)
        //_date.setDate(1);
        setDate(_date)
    }

    return <FlexColumn gap={FlexGap.TINY_8} alignItems={AlignItems.CENTER}>
        <CalendarHeader date={date} monthCount={1} onDateChange={onDateChange}/>
        <CalendarMonth year={date.getFullYear()} monthIndex={date.getMonth()}></CalendarMonth>
    </FlexColumn>
}

