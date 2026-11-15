export function px(num: number) {
    return `${num}px`
}

export function rem(num: number) {
    return `${num}rem`
}

export function cn(...classes: (string|undefined|false)[]) {
    return classes.filter(x => x).join(" ")
}