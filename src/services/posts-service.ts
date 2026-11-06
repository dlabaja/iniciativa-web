import {normalize} from "../utils/string-utils.ts";
import {random} from "../utils/random-utils.ts"

export class PostsService {
    private static _random = random(420_069);
    
    public static getId(title: string) {
        return normalize(
            title.split(" ").slice(0, this._random(4, 7)).join(" "),
            "-")
    }
}