import {FlexColumn} from '../flex/flex-column.tsx';
import {FlexGap} from "../../enums/flex.ts";
import {CalendarWeek} from './calendar-week.tsx';

interface Props {
    year: number
    monthIndex: number
}

export function CalendarMonth(props: Props) {
    const {year, monthIndex} = props;
    const date = new Date(year, monthIndex, 0);
    const firstDayOfMonth = (date.getDay() - 1) % 7; // pondělí je první
    console.log(date, firstDayOfMonth)
    date.setDate(date.getDate() - firstDayOfMonth + 1)

    return <FlexColumn gap={FlexGap.TINY_8}>
        {Array.from({length: 6}).map((_, i) => {
                const _date = new Date(date);
                _date.setDate(date.getDate() + (i * 7));
                return <CalendarWeek weekStart={_date}/>;
            }
        )}
    </FlexColumn>
}