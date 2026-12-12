import type { APIRoute } from "astro";
import {
    getAllItems,
    getAvailableTags,
    saveAllItems,
    type ManagedItem,
} from "@/lib/comunicacion";
import { markdownToHtml } from "@/lib/markdown";

export const prerender = false;

interface PayloadBody {
    id?: string;
    type?: "news" | "event";
    title?: string;
    externalUrl?: string;
    image?: string;
    content?: string;
    publishedAt?: string;
    endDate?: string;
    color?: string;
    tags?: string[];
    location?: string;
}

export const POST: APIRoute = async ({ request }) => {
    try {
        const body = (await request.json()) as PayloadBody;
        const items = await getAllItems();
        const allowedTags = await getAvailableTags();

        const isEvent = body.type === "event";
        const validTags = Array.isArray(body.tags)
            ? body.tags.filter((t) => allowedTags.includes(t))
            : [];

        const newItem: ManagedItem = {
            id: `${isEvent ? "event" : "news"}-${Date.now()}`,
            type: isEvent ? "event" : "news",
            title: String(body.title ?? "").trim(),
            externalUrl:
                isEvent && body.externalUrl?.trim()
                    ? body.externalUrl.trim()
                    : undefined,
            image: String(body.image ?? "").trim(),
            content: markdownToHtml(String(body.content ?? "")),
            publishedAt: body.publishedAt
                ? new Date(body.publishedAt).toISOString()
                : new Date().toISOString(),
            endDate:
                isEvent && body.endDate
                    ? new Date(body.endDate).toISOString()
                    : undefined,
            color: isEvent ? String(body.color || "#0056b3") : undefined,
            tags: validTags,
            location:
                isEvent && body.location?.trim()
                    ? body.location.trim()
                    : undefined,
        };

        items.unshift(newItem);
        await saveAllItems(items);

        return new Response(JSON.stringify({ ok: true, item: newItem }), {
            status: 201,
        });
    } catch {
        return new Response(
            JSON.stringify({ ok: false, error: "Error al crear" }),
            { status: 500 },
        );
    }
};

export const PUT: APIRoute = async ({ request }) => {
    try {
        const body = (await request.json()) as PayloadBody;
        const items = await getAllItems();
        const allowedTags = await getAvailableTags();
        const index = items.findIndex((i) => i.id === body.id);

        if (index === -1) {
            return new Response(
                JSON.stringify({ ok: false, error: "No encontrado" }),
                { status: 404 },
            );
        }

        const isEvent = body.type === "event";
        const validTags = Array.isArray(body.tags)
            ? body.tags.filter((t) => allowedTags.includes(t))
            : [];

        items[index] = {
            ...items[index],
            type: isEvent ? "event" : "news",
            title: String(body.title ?? "").trim(),
            externalUrl:
                isEvent && body.externalUrl?.trim()
                    ? body.externalUrl.trim()
                    : undefined,
            image: String(body.image ?? "").trim(),
            content: markdownToHtml(String(body.content ?? "")),
            publishedAt: body.publishedAt
                ? new Date(body.publishedAt).toISOString()
                : items[index].publishedAt,
            endDate:
                isEvent && body.endDate
                    ? new Date(body.endDate).toISOString()
                    : undefined,
            color: isEvent ? String(body.color || "#0056b3") : undefined,
            tags: validTags,
            location:
                isEvent && body.location?.trim()
                    ? body.location.trim()
                    : undefined,
        };

        await saveAllItems(items);
        return new Response(JSON.stringify({ ok: true, item: items[index] }), {
            status: 200,
        });
    } catch {
        return new Response(
            JSON.stringify({ ok: false, error: "Error al actualizar" }),
            { status: 500 },
        );
    }
};

export const DELETE: APIRoute = async ({ request }) => {
    try {
        const { id } = (await request.json()) as { id?: string };
        const items = await getAllItems();
        const filtered = items.filter((i) => i.id !== id);

        await saveAllItems(filtered);
        return new Response(JSON.stringify({ ok: true }), { status: 200 });
    } catch {
        return new Response(
            JSON.stringify({ ok: false, error: "Error al eliminar" }),
            { status: 500 },
        );
    }
};
