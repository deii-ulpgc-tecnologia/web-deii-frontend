import type { APIRoute } from "astro";
import { createTag, getAvailableTags } from "@/lib/comunicacion";

export const prerender = false;

export const GET: APIRoute = async () => {
    const tags = await getAvailableTags();
    return new Response(JSON.stringify({ ok: true, tags }), { status: 200 });
};

export const POST: APIRoute = async ({ request }) => {
    try {
        const hasPermission = true;
        if (!hasPermission) {
            return new Response(
                JSON.stringify({
                    ok: false,
                    error: "Sin permisos para crear etiquetas",
                }),
                { status: 403 },
            );
        }

        const { tag } = (await request.json()) as { tag?: string };
        if (!tag || !tag.trim()) {
            return new Response(
                JSON.stringify({ ok: false, error: "Etiqueta vacía" }),
                { status: 400 },
            );
        }

        const tags = await createTag(tag);
        return new Response(JSON.stringify({ ok: true, tags }), {
            status: 201,
        });
    } catch {
        return new Response(
            JSON.stringify({ ok: false, error: "Error al crear etiqueta" }),
            { status: 500 },
        );
    }
};
