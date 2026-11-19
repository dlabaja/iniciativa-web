import {CollectionEntry} from "astro:content";
import {Text} from "../../../../components/text/text.tsx";
import {FontSize, FontWeight} from "../../../../enums/text.ts";
import {FlexColumn} from "../../../../components/flex/flex-column.tsx";
import {AlignItems, FlexGap} from "../../../../enums/flex.ts";
import {Link} from "../../../../components/link/link.tsx";
import {format, isEqual} from "date-fns";
import {Heading} from "../../../../components/heading/heading.tsx";
import styles from "./event.module.scss";
import {FlexRow} from "../../../../components/flex/flex-row.tsx";
import {Icon} from "../../../../components/icon/icon.tsx";
import {IconType} from "../../../../enums/iconType.ts";
import {px} from "../../../../utils/style-utils.ts";

interface Props {
    event: CollectionEntry<"events">
}

export function Event(props: Props) {
    const {event} = props;
    const rendered = event.rendered
        ? event.rendered.html
            .replaceAll("<h4", "<h6")
            .replaceAll("<h3", "<h5")
            .replaceAll("<h2", "<h4")
            .replaceAll("<h1", "<h3")
        : ""

    const formatDate = (date: Date) => {
        return format(date, "d. MM yyyy HH:mm")
    }

    const dateStr = isEqual(event.data.start, event.data.end)
        ? formatDate(event.data.start)
        : `${formatDate(event.data.start)} - ${formatDate(event.data.end)}`

    return <FlexColumn gap={FlexGap.SMALL_16}>
        <Heading level={2} text={`${event.data.title}`}/>
        <FlexColumn gap={FlexGap.TINY_8}>
            <EventInfo text={dateStr} icon={IconType.TIME}/>
            <EventInfo text={event.data.author} icon={IconType.PERSON}/>
            <Link route={event.data.locationUrl}>
                <EventInfo text={event.data.location} icon={IconType.LOCATION}/>
            </Link>
        </FlexColumn>
        {event.rendered &&
            <>
                <div dangerouslySetInnerHTML={{__html: rendered}} class={styles.content}/>
                <div class={styles.line}/>
            </>}
    </FlexColumn>
}

interface EventInfoProps {
    text: string
    icon: IconType
}

function EventInfo(props: EventInfoProps) {
    const {text, icon} = props;

    return <FlexRow gap={FlexGap.TINY_8} alignItems={AlignItems.CENTER}>
        <div style={{paddingTop: px(2)}}>
            <Icon icon={icon} width={20}/>
        </div>
        <Text fontSize={FontSize.M_24} fontWeight={FontWeight.SEMIBOLD}>
            {text}
        </Text>
    </FlexRow>

}