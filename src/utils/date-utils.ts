export function tryParseDate(date: string | undefined) {
    return new Date(Date.parse(date || "")) || new Date()
}