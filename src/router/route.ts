export enum Route {
    Home = "/",
    Contact = "/contact",
    Calendar = "/calendar",
    Posts = "/posts"
}

export function getPostUrl(postId: string) {
    return join(Route.Posts, postId);
}

export function getPostPageUrl(page: number) {
    return join(Route.Posts, page.toString());
}

function join(...paths: string[]) {
    return paths.join("/");
}

