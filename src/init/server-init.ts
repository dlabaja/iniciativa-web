import {setDefaultOptions} from "date-fns";
import {cs} from "date-fns/locale";

export function ServerInit() {
    setDefaultOptions({locale: cs});
}