import {FlexColumn} from '../flex/flex-column.tsx';
import {FlexGap} from "../../enums/flex.ts";
import {CalendarWeek} from './calendar-week.tsx';
import {CollectionEntry} from "astro:content";
import {addWeeks, getMonth, isSameWeek, startOfWeek} from "date-fns";

interface Props {
    startOfMonth: Date
    events: CollectionEntry<"events">[]
}

export function CalendarMonth(props: Props) {
    const {startOfMonth, events} = props;
    const firstDay = startOfWeek(startOfMonth);
    console.log(firstDay, startOfMonth)

    return <FlexColumn gap={FlexGap.TINY_8}>
        {Array.from({length: 6}).map((_, i) => {
                const weekStart = addWeeks(firstDay, i);
                const weekEvents = events.filter(x =>
                    isSameWeek(x.data.start, weekStart))

                return <CalendarWeek weekStart={weekStart} events={weekEvents} currentMonth={getMonth(startOfMonth)}/>;
            }
        )}
    </FlexColumn>
}