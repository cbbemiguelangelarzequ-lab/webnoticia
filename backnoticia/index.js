const express = require("express");
const cors = require("cors");
const mysql = require("mysql2/promise");
const axios = require("axios");


const PORT = 4000;

const DB_CONFIG = {
    host: "localhost",
    user: "root",
    password: "micvis02",
    database: "websoft_news"
};

const OLLAMA_URL = "http://localhost:11434/api/generate";
const OLLAMA_MODEL = "gemma3";

async function createPool() {
    const pool = await mysql.createPool(DB_CONFIG);
    return pool;
}

async function start() {
    const app = express();
    const pool = await createPool();

    app.use(cors({ origin: "http://localhost:5173" }));
    app.use(express.json());

    // --------- ENDPOINTS ---------

    // Todas las noticias
    app.get("/api/news", async (req, res) => {
        try {
            const [rows] = await pool.query(
                "SELECT id, title, category, body, image_url, created_at FROM news ORDER BY created_at DESC"
            );
            res.json(rows);
        } catch (err) {
            console.error(err);
            res.status(500).json({ message: "Error al obtener noticias" });
        }
    });

    // Una noticia por ID
    app.get("/api/news/:id", async (req, res) => {
        try {
            const [rows] = await pool.query(
                "SELECT id, title, category, body, image_url, created_at FROM news WHERE id = ?",
                [req.params.id]
            );
            if (rows.length === 0) {
                return res.status(404).json({ message: "Noticia no encontrada" });
            }
            res.json(rows[0]);
        } catch (err) {
            console.error(err);
            res.status(500).json({ message: "Error al obtener la noticia" });
        }
    });

    // Crear noticia (para pruebas con Postman/Insomnia)
    app.post("/api/news", async (req, res) => {
        const { title, category, body, image_url } = req.body;
        try {
            const [result] = await pool.query(
                "INSERT INTO news (title, category, body, image_url) VALUES (?, ?, ?, ?)",
                [title, category, body, image_url]
            );
            res.status(201).json({ id: result.insertId });
        } catch (err) {
            console.error(err);
            res.status(500).json({ message: "Error al crear noticia" });
        }
    });

    // IA: resumen de la noticia con Ollama (Gemma3)
    app.post("/api/ai/summary", async (req, res) => {
        const { text } = req.body;
        if (!text) {
            return res.status(400).json({ message: "Falta el texto" });
        }

        try {
            const response = await axios.post(
                OLLAMA_URL,
                {
                    model: OLLAMA_MODEL,
                    prompt:
                        "Resume en un solo párrafo, claro y breve, la siguiente noticia en español:\n\n" +
                        text,
                    stream: false
                },
                { timeout: 60000 }
            );

            const summary = response.data.response || "No se pudo generar resumen.";
            res.json({ summary });
        } catch (err) {
            console.error("Error llamando a Ollama:", err.message);
            res
                .status(500)
                .json({ message: "Error al generar resumen con IA", error: err.message });
        }
    });

    // ------------------------------

    app.listen(PORT, () => {
        console.log(`Backend backSoft escuchando en http://localhost:${PORT}`);
    });
}

start().catch((err) => {
    console.error("Error al iniciar servidor:", err);
});
