// export

import {IFlexLayoutProps} from "./flex-props.ts";
import {Flex} from "./flex.tsx";

export interface IFlexRowProps extends IFlexLayoutProps {
}

export function FlexRow(props: IFlexRowProps) {
    const {children} = props;
    
    return <Flex {...props} isRow={true}>
        {children}
    </Flex>
}