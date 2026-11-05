
export interface Event {
    title: string
    start: Date
    end: Date
    author: string
    location: string
    locationUrl: string
    content: AstroNode
}

export class Event {
    public title: string;
    public start: Date;
    public end: Date;
    public author: string;
    public location: string;
    public locationUrl: string;
    public content: AstroNode;

    constructor(data: Event) {
        this.title = data.title;
        this.start = data.start;
        this.end = data.end;
        this.author = data.author;
        this.location = data.location;
        this.locationUrl = data.locationUrl;
        this.content = data.content;
    }
}