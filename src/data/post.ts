export interface IPost {
    id: number
    title: string
    date: Date
    author: string
    content: AstroNode
}

export class Post {
    public id: number;
    public title: string;
    public date: Date;
    public author: string;
    public content: AstroNode;
    
    constructor(data: IPost) {
        this.id = data.id;
        this.title = data.title;
        this.date = data.date;
        this.author = data.author;
        this.content = data.content;
    }
}