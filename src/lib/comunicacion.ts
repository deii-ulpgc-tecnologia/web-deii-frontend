import fs from "node:fs/promises";
import path from "node:path";
import { NEWS } from "@/constants/News";
import { EVENTS } from "@/constants/Events";
import { markdownToHtml } from "@/lib/markdown";

export interface ManagedItem {
    id: string;
    type: "news" | "event";
    title: string;
    externalUrl?: string;
    image: string;
    content: string;
    publishedAt: string;
    endDate?: string;
    color?: string;
    tags?: string[];
    location?: string;
}

export interface NewsListEntry {
    id: string;
    type: "news";
    title: string;
    image: string;
    content: string;
    publishedAt: Date;
    tags?: string[];
}

export interface EventListEntry {
    id: string;
    type: "event";
    title: string;
    externalUrl?: string;
    image: string;
    content: string;
    publishedAt: Date;
    startDate: Date;
    date: Date;
    endDate?: Date;
    color: string;
    tags?: string[];
    location?: string;
}

interface RawEntry {
    id: string | number;
    title: string;
    externalUrl?: string;
    image: string;
    content?: string;
    description?: string;
    publishedAt?: Date | string;
    startDate?: Date | string;
    date?: Date | string;
    endDate?: Date | string;
    color?: string;
    tags?: string[];
    location?: string;
}

const DATA_DIR = path.resolve(process.cwd(), "data");
const DATA_FILE = path.join(DATA_DIR, "comunicacion.json");
const TAGS_FILE = path.join(DATA_DIR, "tags.json");

const DEFAULT_TAGS: string[] = [
    "infraestructura",
    "estudiantado",
    "accesibilidad",
    "normativa",
    "cultura",
];

async function ensureStore(): Promise<ManagedItem[]> {
    try {
        const raw = await fs.readFile(DATA_FILE, "utf-8");
        return JSON.parse(raw) as ManagedItem[];
    } catch {
        const rawNews = NEWS as unknown as RawEntry[];
        const rawEvents = EVENTS as unknown as RawEntry[];

        const initialNews: ManagedItem[] = rawNews.map((n) => ({
            id: String(n.id),
            type: "news",
            title: n.title,
            image: n.image,
            content: markdownToHtml(n.content ?? ""),
            publishedAt: new Date(n.publishedAt ?? Date.now()).toISOString(),
            tags: Array.isArray(n.tags) ? n.tags : [],
        }));

        const initialEvents: ManagedItem[] = rawEvents.map((e) => {
            const start = new Date(
                e.startDate ?? e.publishedAt ?? e.date ?? Date.now(),
            );
            const end = e.endDate
                ? new Date(e.endDate).toISOString()
                : undefined;

            return {
                id: String(e.id),
                type: "event",
                title: e.title,
                externalUrl: e.externalUrl,
                image: e.image,
                content: markdownToHtml(e.content ?? e.description ?? ""),
                publishedAt: start.toISOString(),
                endDate: end,
                color: e.color ?? "#0056b3",
                tags: Array.isArray(e.tags) ? e.tags : [],
                location: e.location,
            };
        });

        const combined = [...initialNews, ...initialEvents];
        await saveAllItems(combined);
        return combined;
    }
}

export async function saveAllItems(items: ManagedItem[]): Promise<void> {
    await fs.mkdir(DATA_DIR, { recursive: true });
    await fs.writeFile(DATA_FILE, JSON.stringify(items, null, 2), "utf-8");
}

export async function getAllItems(): Promise<ManagedItem[]> {
    return await ensureStore();
}

export async function getNewsList(): Promise<NewsListEntry[]> {
    const items = await ensureStore();
    return items
        .filter((i) => i.type === "news")
        .map((i) => ({
            id: i.id,
            type: "news" as const,
            title: i.title,
            image: i.image,
            content: i.content,
            publishedAt: new Date(i.publishedAt),
            tags: i.tags,
        }));
}

export async function getEventsList(): Promise<EventListEntry[]> {
    const items = await ensureStore();
    return items
        .filter((i) => i.type === "event")
        .map((i) => ({
            id: i.id,
            type: "event" as const,
            title: i.title,
            externalUrl: i.externalUrl,
            image: i.image,
            content: i.content,
            publishedAt: new Date(i.publishedAt),
            startDate: new Date(i.publishedAt),
            date: new Date(i.publishedAt),
            endDate: i.endDate ? new Date(i.endDate) : undefined,
            color: i.color ?? "#0056b3",
            tags: i.tags,
            location: i.location,
        }));
}

export async function getAvailableTags(): Promise<string[]> {
    try {
        const raw = await fs.readFile(TAGS_FILE, "utf-8");
        return JSON.parse(raw) as string[];
    } catch {
        await fs.mkdir(DATA_DIR, { recursive: true });
        await fs.writeFile(
            TAGS_FILE,
            JSON.stringify(DEFAULT_TAGS, null, 2),
            "utf-8",
        );
        return [...DEFAULT_TAGS];
    }
}

export async function createTag(rawTag: string): Promise<string[]> {
    const normalized = rawTag
        .trim()
        .replace(/^#+/, "")
        .toLowerCase()
        .replace(/\s+/g, "-");

    if (!normalized) {
        return await getAvailableTags();
    }

    const current = await getAvailableTags();
    if (!current.includes(normalized)) {
        current.push(normalized);
        await fs.mkdir(DATA_DIR, { recursive: true });
        await fs.writeFile(
            TAGS_FILE,
            JSON.stringify(current, null, 2),
            "utf-8",
        );
    }
    return current;
}
