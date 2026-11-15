import {AlignItems, FlexGap, JustifyContent} from "../../enums/flex.ts";
import {Button} from "../button/button.tsx";
import {Text} from "../text/text.tsx";
import {FontSize, FontWeight, TextAlign} from "../../enums/text.ts";
import {FlexRow} from '../flex/flex-row.tsx';
import {ButtonType} from "../../enums/button-type.ts";
import {px} from "../../utils/style-utils.ts";
import styles from "./calendar.module.scss";

interface Props {
    date: Date
    monthCount: number
    onDateChange: (monthCount: number) => void
}

export function CalendarHeader(props: Props) {
    const {date, monthCount, onDateChange} = props;

    return <FlexRow
        gap={FlexGap.SMALLEST_4}
        justifyContent={JustifyContent.SPACE_BETWEEN}
        alignItems={AlignItems.CENTER}
    >
        <Button onClick={() => onDateChange(-monthCount)} type={ButtonType.TRANSPARENT}>
            <Text fontSize={FontSize.XL_40} fontWeight={FontWeight.SEMIBOLD} style={{paddingBottom: px(6)}}>
                ←
            </Text>
        </Button>
        <div className={styles.headerText}>
            <Text fontSize={FontSize.XXL_48} fontWeight={FontWeight.SEMIBOLD} textAlign={TextAlign.CENTER}>
                {new Intl.DateTimeFormat("cs-CZ", {
                    month: "long",
                    year: "numeric"
                }).format(date)}
            </Text>
        </div>
        <Button onClick={() => onDateChange(monthCount)} type={ButtonType.TRANSPARENT}>
            <Text fontSize={FontSize.XXL_48} fontWeight={FontWeight.SEMIBOLD} style={{paddingBottom: px(6)}}>
                →
            </Text>
        </Button>
    </FlexRow>
}
