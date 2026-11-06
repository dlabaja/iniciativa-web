// export

import {IFlexProps} from "./flex-props.ts";
import {FlexGap} from "../../enums/flex.ts";
import {Flex} from "./flex.tsx";

export interface IFlexItemProps extends IFlexProps {
}

export function FlexItem(props: IFlexItemProps) {
    const {children} = props;
    
    return <Flex {...props} isRow={false} gap={FlexGap.SMALLEST_4}>
        {children}
    </Flex>
}