export enum Route {
    Home = "/",
    Contact = "/contact",
    Calendar = "/calendar",
    Posts = "/posts"
}

export function getPostUrl(postId: string) {
    return join(Route.Posts, postId);
}

function join(...paths: string[]) {
    return paths.join("/");
}

