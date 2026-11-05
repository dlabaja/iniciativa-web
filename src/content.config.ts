import {defineCollection} from "astro/content/config";
import {glob} from "astro/loaders";
import {z} from "astro/zod";

const postsCollection = defineCollection({
    loader: glob({base: "./src/assets/content/posts", pattern: "**/*.md"}),
    schema: z.object({
        title: z.string(),
        date: z.coerce.date(),
        author: z.string(),
    }),
});

const eventsCollection = defineCollection({
    loader: glob({base: "./src/assets/content/events", pattern: "**/*.md"}),
    schema: z.object({
        title: z.string(),
        start: z.coerce.date(),
        end: z.coerce.date(),
        author: z.string(),
        location: z.string(),
        locationUrl: z.url(),
    }),
});

// povinný
export const collections = {
    posts: postsCollection,
    events: eventsCollection,
};