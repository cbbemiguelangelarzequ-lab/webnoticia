import React from "react";
import "./NewsCard.css";

export interface News {
    id: number;
    title: string;
    category?: string | null;
    body: string;
    image_url: string | null;
    created_at: string;
}

interface Props {
    news: News;
}

const NewsCard: React.FC<Props> = ({ news }) => {
    const resume = news.body.length > 150 ? news.body.slice(0, 150) + "..." : news.body;

    return (
        <article className="news-card">
            <div className="news-card__image">
                {news.image_url ? (
                    <img src={news.image_url} alt={news.title} />
                ) : (
                    <div className="news-card__noimg">Sin imagen</div>
                )}
            </div>

            <div className="news-card__content">
                <div className="news-card__meta">
                    <span className="news-card__time">
                        🕐 {new Date(news.created_at).toLocaleTimeString("es-BO", {
                            hour: "2-digit",
                            minute: "2-digit"
                        })}
                    </span>
                    <span className="news-card__category">
                        {news.category || "General"}
                    </span>
                </div>

                <h3 className="news-card__title">{news.title}</h3>
                <p className="news-card__body">{resume}</p>
            </div>
        </article>
    );
};

export default NewsCard;
