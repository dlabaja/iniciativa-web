import {IFlexLayoutProps} from "./flex-props.ts";
import {Flex} from "./flex.tsx";

interface Props extends IFlexLayoutProps {
}

export function FlexRow(props: Props) {
    const {children} = props;
    
    return <Flex {...props} isRow={true}>
        {children}
    </Flex>
}