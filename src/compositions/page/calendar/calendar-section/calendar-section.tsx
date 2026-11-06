import {CollectionEntry} from "astro:content";
import {FlexColumn} from "../../../../components/flex/flex-column.tsx";
import {FlexGap} from "../../../../enums/flex.ts";
import {Calendar} from "../../../../components/calendar/calendar.tsx";
import {Event} from "../event/event.tsx";
import {useState} from "preact/hooks";

interface Props {
    events: CollectionEntry<"events">[]
}

export function CalendarSection(props: Props) {
    const {events} = props;
    const [displayedEvents, setDisplayedEvents] = useState<CollectionEntry<"events">[] | null>(null);

    return <FlexColumn gap={FlexGap.TINY_8}>
        <Calendar
            startDate={new Date()}
            events={events}
            onEventClick={(e) => {
                setDisplayedEvents(e);
            }}/>
        {displayedEvents && displayedEvents.map(x => <Event event={x}/>)}
    </FlexColumn>
}