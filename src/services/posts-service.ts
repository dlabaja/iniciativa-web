import {normalize} from "../utils/string-utils.ts";
import {random} from "../utils/random-utils.ts"
import {CollectionEntry} from "astro:content";

export class PostsService {
    public static readonly postsPerPage = 10;
    private static _random = random(420_069);
    
    public static getId(title: string) {
        return normalize(
            title.split(" ").slice(0, this._random(4, 7)).join(" "),
            "-")
    }
    
    public static getPosts(page: number, allPosts: CollectionEntry<"posts">[]) {
        const start = page * 2 - 1
        return allPosts.slice(start, start + PostsService.postsPerPage) 
            || allPosts.slice(0, PostsService.postsPerPage)
    }
    
    public static pageCount(allPosts: CollectionEntry<"posts">[]) {
        return Math.ceil(allPosts.length / PostsService.postsPerPage)
    }
}