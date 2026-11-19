import facebook from "../../assets/icons/facebook.png";
import instagram from "../../assets/icons/instagram.png";
import mail from "../../assets/icons/mail.png";
import location from "../../assets/icons/location.svg";
import person from "../../assets/icons/person.svg";
import time from "../../assets/icons/time.svg";
import {IconType} from "../../enums/iconType.ts";

interface Props {
    icon: IconType
    width?: number
    height?: number
}

export function Icon(props: Props) {
    const {icon, width, height} = props;

    const getImage = (icon: IconType) => {
        switch (icon) {
            case IconType.INSTAGRAM:
                return instagram;
            case IconType.FACEBOOK:
                return facebook;
            case IconType.MAIL:
                return mail;
            case IconType.LOCATION:
                return location;
            case IconType.PERSON:
                return person;
            case IconType.TIME:
                return time;
        }
    }

    return <img src={getImage(icon).src} width={width} height={height} alt="icon"/>
}



