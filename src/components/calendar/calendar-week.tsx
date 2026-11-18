import {FlexRow} from '../flex/flex-row.tsx';
import {CalendarDay} from './calendar-day.tsx';
import {JustifyContent} from "../../enums/flex.ts";
import {CollectionEntry} from "astro:content";
import {addDays, getMonth, isAfter, isBefore, isSameDay, isSunday} from "date-fns";
import styles from "./calendar.module.scss"

interface Props {
    weekStart: Date,
    currentMonth: number,
    events: CollectionEntry<"events">[],
    onEventClick: (event: CollectionEntry<"events">[]) => void,
    selectedEvent?: CollectionEntry<"events">
}

export function CalendarWeek(props: Props) {
    const {weekStart, currentMonth, events, onEventClick, selectedEvent} = props;

    return <div class={styles.week}>
        <FlexRow justifyContent={JustifyContent.SPACE_BETWEEN} fullWidth>
            {Array.from({length: 7})
                .map((_, i) => {
                    const date = addDays(weekStart, i);

                    const grayed = getMonth(date) !== currentMonth
                    const dayEvents = events.filter(x =>
                        isSameDay(date, x.data.start) || (isAfter(date, x.data.start) && isBefore(date, x.data.end)))

                    return <CalendarDay date={date}
                                        grayed={grayed}
                                        events={dayEvents}
                                        onEventClick={onEventClick}
                                        selectedEvent={selectedEvent}
                                        sunday={isSunday(date)}
                    />;
                })}
        </FlexRow>
    </div>
}
