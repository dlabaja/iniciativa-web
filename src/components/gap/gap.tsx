import {px} from "../../utils/style-utils.ts";

interface Props {
    height: number
}

export function Gap(props: Props) {
    const {height} = props;
    
    return <div style={{height: px(height)}} />
}