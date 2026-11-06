import {Flex} from "./flex.tsx";
import {IFlexItemProps} from "./flex.ts";
import {FlexGap} from "../../enums/flex.ts";

interface Props extends IFlexItemProps {
}

export function FlexItem(props: Props) {
    const {children} = props;
    
    return <Flex {...props} isRow={false} gap={FlexGap.SMALLEST_4}>
        {children}
    </Flex>
}