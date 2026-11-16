import {CollectionEntry} from "astro:content";
import {FlexColumn} from "../../../../components/flex/flex-column.tsx";
import {AlignItems, FlexGap} from "../../../../enums/flex.ts";
import {Calendar} from "../../../../components/calendar/calendar.tsx";
import {Event} from "../event/event.tsx";
import {useState} from "preact/hooks";
import {Heading} from "../../../../components/heading/heading.tsx";

export interface ICalendarSectionProps {
    events: CollectionEntry<"events">[]
}

export function CalendarSection(props: ICalendarSectionProps) {
    const {events} = props;
    const [displayedEvents, setDisplayedEvents] = useState<CollectionEntry<"events">[] | null>(null);

    return <FlexColumn gap={FlexGap.LARGE_32} alignItems={AlignItems.CENTER}>
        <Heading text={"Kalendář"} level={1}/>
        <FlexColumn gap={FlexGap.LARGE_32}>
            <Calendar
                startDate={new Date()}
                events={events}
                onEventClick={(e) => {
                    setDisplayedEvents(e);
                }}/>
            {displayedEvents &&
                <FlexColumn gap={FlexGap.LARGE_32} style={{alignSelf: "flex-start"}}>
                    {displayedEvents.map(x => <Event event={x}/>)}
                </FlexColumn>}
        </FlexColumn>
    </FlexColumn>
}