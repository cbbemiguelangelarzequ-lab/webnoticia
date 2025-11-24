import React, { useEffect, useState } from "react";
import NewsCard from "./NewsCard";
import type { News } from "./NewsCard";
import { fetchNews } from "../services/api";
import "./Noticias.css";

const Noticias: React.FC = () => {
    const [news, setNews] = useState<News[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const load = async () => {
            try {
                const data = await fetchNews();
                setNews(data);
            } catch (e: any) {
                setError(e.message);
            } finally {
                setLoading(false);
            }
        };
        load();
    }, []);

    if (loading) return <p className="noticias__status">Cargando noticias...</p>;
    if (error) return <p className="noticias__status error">{error}</p>;

    return (
        <section className="noticias">
            <h2>Últimas noticias</h2>

            <div className="noticias__grid">
                {news.map((n) => (
                    <NewsCard key={n.id} news={n} />
                ))}
            </div>
        </section>
    );
};

export default Noticias;
