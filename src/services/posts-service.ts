import {Post} from "../data/post.ts";
import {MarkdownInstance} from "astro";

interface IPostFrontmatter {
    id?: number;
    title?: string;
    date?: string;
    author?: string;
}

export class PostsService {
    public static readonly posts = this.getPosts();
    
    private static getPosts() {
        const posts: Post[] = [];
        const modules = Object.values(import.meta.glob<MarkdownInstance<IPostFrontmatter>>("../content/posts/*.md", { eager: true }));
        for (const module of modules) {
            posts.push(new Post({
                id: module.frontmatter.id || -1,
                title: module.frontmatter.title || "",
                date: new Date(Date.parse(module.frontmatter.date || "")) || new Date(),
                author: module.frontmatter.author || "",
                content: module.Content || undefined
            }));
        }
        return posts;
    }
}