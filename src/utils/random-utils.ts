export function random(seed: number) {
    // tohle prý tvoří random čísla
    return function(start: number, end: number) {
        seed |= 0;
        seed = seed + 0x6D2B79F5 | 0;
        let t = Math.imul(seed ^ seed >>> 15, 1 | seed);
        t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
        const res = ((t ^ t >>> 14) >>> 0) / 4294967296
        return Math.floor((end - start) * res + start);
    }
}