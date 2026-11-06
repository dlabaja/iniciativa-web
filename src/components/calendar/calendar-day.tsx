import {Text} from "../text/text.tsx";
import {FontSize, TextAlign} from "../../enums/text.ts";
import {FlexItem} from "../flex/flex-item.tsx";
import {AlignItems} from "../../enums/flex.ts";
import styles from "./calendar.module.scss"

interface Props {
    date: Date
}

export function CalendarDay(props: Props) {
    const {date} = props;

    return <FlexItem alignItems={AlignItems.CENTER}>
        <div class={styles.day}>
            <Text fontSize={FontSize.S_18} textAlign={TextAlign.CENTER}>
                {date.getUTCDate()}
            </Text>
        </div>
    </FlexItem>
}
 


