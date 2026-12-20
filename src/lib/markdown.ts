import { marked } from "marked";
import TurndownService from "turndown";

marked.setOptions({
    gfm: true,
    breaks: true,
});

const turndownService = new TurndownService({
    headingStyle: "atx",
    bulletListMarker: "-",
    codeBlockStyle: "fenced",
});

// Convierte Markdown a HTML para guardar en base de datos
export function markdownToHtml(markdown: string): string {
    if (!markdown.trim()) return "";
    return marked.parse(markdown, { async: false });
}

// Convierte el HTML almacenado de vuelta a Markdown al abrir el editor
export function htmlToMarkdown(html: string): string {
    if (!html.trim()) return "";
    if (!/<[a-z][\s\S]*>/i.test(html)) return html;
    return turndownService.turndown(html);
}

// Extrae texto plano limpio para los resúmenes de las tarjetas
export function stripHtml(html: string): string {
    return html
        .replace(/<[^>]+>/g, " ")
        .replace(/&nbsp;/g, " ")
        .replace(/&amp;/g, "&")
        .replace(/&lt;/g, "<")
        .replace(/&gt;/g, ">")
        .replace(/&quot;/g, '"')
        .replace(/&#39;/g, "'")
        .replace(/\s+/g, " ")
        .trim();
}
