import type { News } from "../components/NewsCard";

const API_URL = "http://localhost:4000";

export async function fetchNews(): Promise<News[]> {
    const res = await fetch(`${API_URL}/api/news`);
    if (!res.ok) throw new Error("Error al cargar noticias");
    return res.json();
}

export async function getSummary(text: string): Promise<string> {
    const res = await fetch(`${API_URL}/api/ai/summary`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text })
    });

    if (!res.ok) throw new Error("Error al generar resumen IA");
    const data = await res.json();
    return data.summary;
}
