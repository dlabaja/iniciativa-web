export function normalize(str: string, sep: string) {
    return str.split(" ").map(x =>
        x.toLowerCase()
            .normalize('NFD')
            .replace(/[^a-z0-9]/g, ''))
        .join(sep)
}