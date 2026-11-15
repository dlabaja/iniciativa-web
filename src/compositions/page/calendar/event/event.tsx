import {CollectionEntry} from "astro:content";
import {Text} from "../../../../components/text/text.tsx";
import {FontSize, FontWeight} from "../../../../enums/text.ts";
import {FlexColumn} from "../../../../components/flex/flex-column.tsx";
import {FlexGap} from "../../../../enums/flex.ts";
import {Link} from "../../../../components/link/link.tsx";
import {format, isEqual} from "date-fns";
import {Heading} from "../../../../components/heading/heading.tsx";

interface Props {
    event: CollectionEntry<"events">
}

export function Event(props: Props) {
    const {event} = props;

    const formatDate = (date: Date) => {
        return format(date, "d. MM yyyy HH:mm")
    }

    const dateStr = isEqual(event.data.start, event.data.end)
        ? formatDate(event.data.start)
        : `${formatDate(event.data.start)} - ${formatDate(event.data.end)}`

    return <FlexColumn>
        <Heading level={2} text={`${event.data.title} | ${event.data.author}`}/>
        <Text fontSize={FontSize.S_18} fontWeight={FontWeight.SEMIBOLD}>
            {dateStr}
        </Text>
        <Link route={event.data.locationUrl}>
            <Text fontSize={FontSize.XS_16} fontWeight={FontWeight.SEMIBOLD}>
                {event.data.location}
            </Text>
        </Link>
        {event.rendered &&
            <div dangerouslySetInnerHTML={{__html: event.rendered.html}} />}
    </FlexColumn>
}