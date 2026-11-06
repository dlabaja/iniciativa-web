import {FlexRow} from '../flex/flex-row.tsx';
import {CalendarDay} from './calendar-day.tsx';
import {FlexGap, JustifyContent} from "../../enums/flex.ts";
import {CollectionEntry} from "astro:content";
import {addDays, differenceInDays, getMonth, isSameDay} from "date-fns";

interface Props {
    weekStart: Date
    currentMonth: number 
    events: CollectionEntry<"events">[]
}

export function CalendarWeek(props: Props) {
    const {weekStart, currentMonth, events} = props;

    return <FlexRow gap={FlexGap.SMALLEST_4} justifyContent={JustifyContent.SPACE_BETWEEN} fullWidth>
        {Array.from({length: 7})
            .map((_, i) => {
                const date = addDays(weekStart, i);
                
                const grayed = getMonth(date) !== currentMonth
                const event = events.filter(x => 
                    isSameDay(date, x.data.start))[0]
                
                return <CalendarDay date={date} grayed={grayed} event={event}/>;
            })}
    </FlexRow>
}
