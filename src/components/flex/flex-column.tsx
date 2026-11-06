// export

import {IFlexLayoutProps} from "./flex-props.ts";
import {Flex} from "./flex.tsx";

export interface IFlexColumnProps extends IFlexLayoutProps {
}

export function FlexColumn(props: IFlexColumnProps) {
    const {children} = props;
    
    return <Flex {...props} isRow={false}>
        {children}
    </Flex>
}