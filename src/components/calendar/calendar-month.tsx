import {FlexColumn} from '../flex/flex-column.tsx';
import {FlexGap} from "../../enums/flex.ts";
import {CalendarWeek} from './calendar-week.tsx';

interface Props {
    monthStart: Date
}

export function CalendarMonth(props: Props) {
    const {monthStart} = props;
    const firstDayOfMonth = monthStart.getDay();
    const firstWeekStart = new Date(monthStart);
    firstWeekStart.setDate(firstWeekStart.getDate() - firstDayOfMonth + 1)

    return <FlexColumn gap={FlexGap.TINY_8}>
        {Array.from({length: 6}).map((_, i) => {
                const date = new Date(firstWeekStart);
                date.setDate(date.getDate() + (i * 7));
                return <CalendarWeek weekStart={date}/>;
            }
        )}
    </FlexColumn>
}