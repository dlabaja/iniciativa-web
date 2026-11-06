import {setDefaultOptions} from "date-fns";
import {cs} from "date-fns/locale";

export function ClientInit() {
    setDefaultOptions({locale: cs});
}