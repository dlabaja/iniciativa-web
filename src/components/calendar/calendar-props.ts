import {CollectionEntry} from "astro:content";

export interface ICalendarProps {
    startDate: Date
    events: CollectionEntry<"events">[]
}