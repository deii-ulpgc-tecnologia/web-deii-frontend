import type { APIRoute } from "astro";
import fs from "node:fs/promises";
import path from "node:path";

export const prerender = false;

const UPLOAD_DIR = path.resolve(process.cwd(), "public", "uploads");

export const POST: APIRoute = async ({ request }) => {
    try {
        const formData = await request.formData();
        const file = formData.get("file");

        if (!(file instanceof File)) {
            return new Response(
                JSON.stringify({
                    ok: false,
                    error: "No se recibió ningún archivo",
                }),
                { status: 400 },
            );
        }

        const safeOriginalName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_");
        const uniqueName = `${Date.now()}-${safeOriginalName}`;

        await fs.mkdir(UPLOAD_DIR, { recursive: true });
        const buffer = Buffer.from(await file.arrayBuffer());
        await fs.writeFile(path.join(UPLOAD_DIR, uniqueName), buffer);

        return new Response(
            JSON.stringify({
                ok: true,
                url: `/uploads/${uniqueName}`,
                name: file.name,
                isImage: file.type.startsWith("image/"),
            }),
            { status: 201 },
        );
    } catch {
        return new Response(
            JSON.stringify({ ok: false, error: "Error al subir el archivo" }),
            { status: 500 },
        );
    }
};
