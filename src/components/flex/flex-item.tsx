import {IFlexItemProps} from "./flex-props.ts";
import {FlexGap} from "../../enums/flex.ts";
import {Flex} from "./flex.tsx";

interface Props extends IFlexItemProps {
}

export function FlexItem(props: Props) {
    const {children} = props;
    
    return <Flex {...props} isRow={false} gap={FlexGap.SMALLEST_4}>
        {children}
    </Flex>
}