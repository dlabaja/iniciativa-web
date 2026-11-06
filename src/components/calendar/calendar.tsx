import {FlexColumn} from '../flex/flex-column.tsx';
import {AlignItems, FlexGap} from "../../enums/flex.ts";
import {CalendarHeader} from './calendar-header.tsx';
import {CalendarMonth} from './calendar-month.tsx';

interface Props {
    date: Date
}

export function Calendar(props: Props) {
    const {date} = props;

    return <FlexColumn gap={FlexGap.TINY_8} alignItems={AlignItems.CENTER}>
        <CalendarHeader date={date} monthCount={1}/>
        <CalendarMonth monthStart={date}></CalendarMonth>
    </FlexColumn>
}

