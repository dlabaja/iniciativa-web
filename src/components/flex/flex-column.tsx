import {Flex} from "./flex.tsx";
import {IFlexLayoutProps} from "./flex.ts";

interface Props extends IFlexLayoutProps {
}

export function FlexColumn(props: Props) {
    const {children} = props;
    
    return <Flex {...props} isRow={false}>
        {children}
    </Flex>
}