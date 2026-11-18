import {CollectionEntry} from "astro:content";
import {Text} from "../../../../components/text/text.tsx";
import {FontSize, FontWeight} from "../../../../enums/text.ts";
import {FlexColumn} from "../../../../components/flex/flex-column.tsx";
import {FlexGap} from "../../../../enums/flex.ts";
import {Link} from "../../../../components/link/link.tsx";
import {format, isEqual} from "date-fns";
import {Heading} from "../../../../components/heading/heading.tsx";
import styles from "./event.module.scss";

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

    return <FlexColumn gap={FlexGap.SMALL_16}>
        <Heading level={2} text={`${event.data.title}`}/>
        <FlexColumn gap={FlexGap.TINY_8}>
            <Text fontSize={FontSize.M_24} fontWeight={FontWeight.SEMIBOLD}>
                {dateStr}
            </Text>
            <Text fontSize={FontSize.M_24} fontWeight={FontWeight.SEMIBOLD}>
                pořádá {event.data.author}
            </Text>
            <Link route={event.data.locationUrl}>
                <Text fontSize={FontSize.M_24} fontWeight={FontWeight.SEMIBOLD}>
                    {event.data.location}
                </Text>
            </Link>
        </FlexColumn>
        {event.rendered &&
            <div dangerouslySetInnerHTML={{__html: event.rendered.html}} class={styles.content} />}
    </FlexColumn>
}