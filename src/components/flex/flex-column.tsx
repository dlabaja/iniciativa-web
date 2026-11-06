import {IFlexLayoutProps} from "./flex-props.ts";
import {Flex} from "./flex.tsx";

interface Props extends IFlexLayoutProps {
}

export function FlexColumn(props: Props) {
    const {children} = props;
    
    return <Flex {...props} isRow={false}>
        {children}
    </Flex>
}