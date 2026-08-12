import { env } from "./config/env.js";
const TZ = env.TZ;

export function formatDate(date: Date) {
    return new Intl.DateTimeFormat("en-US", {
        timeZone: TZ,
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true,
        timeZoneName: "short"
    }).format(date);
}

export function randomNum(min: number, max: number) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

export async function wait(seconds: number) {
    return new Promise(resolve => setTimeout(resolve, seconds * 1000));
} 