import {CollectionEntry} from "astro:content";
import {FlexColumn} from "../../../../components/flex/flex-column.tsx";
import {AlignItems, FlexGap, JustifyContent} from "../../../../enums/flex.ts";
import {Calendar} from "../../../../components/calendar/calendar.tsx";
import {Event} from "../event/event.tsx";
import {useState} from "preact/hooks";
import {Heading} from "../../../../components/heading/heading.tsx";
import {px} from "../../../../utils/style-utils.ts";

export interface ICalendarSectionProps {
    events: CollectionEntry<"events">[]
}

export function CalendarSection(props: ICalendarSectionProps) {
    const {events} = props;
    const [displayedEvents, setDisplayedEvents] = useState<CollectionEntry<"events">[]>([]);

    return <FlexColumn gap={FlexGap.LARGE_32} alignItems={AlignItems.CENTER}>
        <Heading text={"Kalendář"} level={1}/>
        <FlexColumn gap={FlexGap.LARGE_32} alignItems={AlignItems.CENTER}>
            <Calendar
                startDate={new Date()}
                events={events}
                selectedEvent={displayedEvents[0]}
                onEventClick={(e) => {
                    setDisplayedEvents(e);
                }}
            />
            <FlexColumn 
                gap={FlexGap.LARGE_32}
                justifyContent={JustifyContent.FLEX_START}
                style={{alignSelf: "flex-start", minHeight: px(250)}}>
                {displayedEvents && displayedEvents.map(x => <Event event={x}/>)}
            </FlexColumn>
        </FlexColumn>
    </FlexColumn>
}