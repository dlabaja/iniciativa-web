import {MarkdownInstance} from "astro";
import {tryParseDate} from "../utils/date-utils.ts";
import {Event} from "../data/event.ts";

interface IEventFrontmatter {
    title?: string
    start?: string
    end?: string
    author?: string
    location?: string
    locationUrl?: string
}

export class EventsService {
    public static readonly events = this.getEvents();
    
    private static getEvents() {
        const events: Event[] = [];
        const modules = Object.values(import.meta.glob<MarkdownInstance<IEventFrontmatter>>("../content/events/*.md", { eager: true }));
        for (const module of modules) {
            events.push(new Event({
                title: module.frontmatter.title || "",
                start: tryParseDate(module.frontmatter.start),
                end: tryParseDate(module.frontmatter.end),
                author: module.frontmatter.author || "",
                location: module.frontmatter.location || "",
                locationUrl: module.frontmatter.locationUrl || "",
                content: module.Content || undefined
            }));
        }
        return events;
    }
}