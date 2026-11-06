import {FlexRow} from '../flex/flex-row.tsx';
import {CalendarDay} from './calendar-day.tsx';
import {FlexGap, JustifyContent} from "../../enums/flex.ts";

interface Props {
    weekStart: Date
}

export function CalendarWeek(props: Props) {
    const {weekStart} = props;

    return <FlexRow gap={FlexGap.SMALLEST_4} justifyContent={JustifyContent.SPACE_BETWEEN} fullWidth>
        {Array.from({length: 7})
            .map((_, i) => {
                const date = new Date(weekStart);
                date.setDate(date.getDate() + i);
                return <CalendarDay date={date}/>;
            })}
    </FlexRow>
}
