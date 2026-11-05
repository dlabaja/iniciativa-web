import {Image} from "./image.ts";

export interface IAnnouncement {
    id: string,
    date: Date
    title: string,
    author: string
    text: string
}

export class Announcement {
    constructor(props) {
        
    }

}