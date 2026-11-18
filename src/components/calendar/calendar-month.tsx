import {FlexColumn} from '../flex/flex-column.tsx';
import {CalendarWeek} from './calendar-week.tsx';
import {CollectionEntry} from "astro:content";
import {addWeeks, getDate, getMonth, isSameWeek, startOfWeek} from "date-fns";

interface Props {
    startOfMonth: Date,
    events: CollectionEntry<"events">[],
    onEventClick: (event: CollectionEntry<"events">[]) => void,
    selectedEvent?: CollectionEntry<"events">
}

export function CalendarMonth(props: Props) {
    const {startOfMonth, events, onEventClick, selectedEvent} = props;
    const firstDay = startOfWeek(startOfMonth);
    const start = getDate(firstDay) == 1 ? addWeeks(firstDay, -1) : firstDay;

    return <FlexColumn>
        {Array.from({length: 6}).map((_, i) => {
                const weekStart = addWeeks(start, i);
                const weekEvents = events.filter(x =>
                    isSameWeek(x.data.start, weekStart))

                return <CalendarWeek
                    weekStart={weekStart}
                    events={weekEvents}
                    selectedEvent={selectedEvent}
                    currentMonth={getMonth(startOfMonth)}
                    onEventClick={onEventClick}
                />;
            }
        )}
    </FlexColumn>
}