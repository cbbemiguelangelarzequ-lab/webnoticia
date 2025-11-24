import React, { useState } from "react";
import "./Chatbot.css";

interface Message {
    role: "user" | "assistant";
    content: string;
}

interface Props {
    onClose: () => void;
    isOpen: boolean;
}

const Chatbot: React.FC<Props> = ({ onClose, isOpen }) => {
    const [messages, setMessages] = useState<Message[]>([
        {
            role: "assistant",
            content: "¡Hola! Soy tu asistente de noticias. Puedo ayudarte a resumir noticias o responder preguntas. ¿En qué puedo ayudarte?"
        }
    ]);
    const [input, setInput] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSend = async () => {
        if (!input.trim()) return;

        const userMessage: Message = { role: "user", content: input };
        setMessages(prev => [...prev, userMessage]);
        setInput("");
        setLoading(true);

        try {
            const response = await fetch("http://localhost:4000/api/ai/summary", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ text: input })
            });

            if (!response.ok) throw new Error("Error al obtener respuesta");

            const data = await response.json();
            const assistantMessage: Message = {
                role: "assistant",
                content: data.summary || "No pude generar una respuesta."
            };

            setMessages(prev => [...prev, assistantMessage]);
        } catch (error) {
            const errorMessage: Message = {
                role: "assistant",
                content: "Lo siento, hubo un error al procesar tu solicitud."
            };
            setMessages(prev => [...prev, errorMessage]);
        } finally {
            setLoading(false);
        }
    };

    const handleKeyPress = (e: React.KeyboardEvent) => {
        if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            handleSend();
        }
    };

    if (!isOpen) return null;

    return (
        <div className="chatbot">
            <div className="chatbot__header">
                <h3>💬 Asistente IA</h3>
                <button onClick={onClose} className="chatbot__close">✕</button>
            </div>

            <div className="chatbot__messages">
                {messages.map((msg, idx) => (
                    <div
                        key={idx}
                        className={`chatbot__message chatbot__message--${msg.role}`}
                    >
                        <div className="chatbot__message-content">
                            {msg.content}
                        </div>
                    </div>
                ))}
                {loading && (
                    <div className="chatbot__message chatbot__message--assistant">
                        <div className="chatbot__message-content chatbot__typing">
                            Escribiendo...
                        </div>
                    </div>
                )}
            </div>

            <div className="chatbot__input">
                <textarea
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyPress={handleKeyPress}
                    placeholder="Escribe tu pregunta o pega el texto de una noticia..."
                    rows={2}
                    disabled={loading}
                />
                <button onClick={handleSend} disabled={loading || !input.trim()}>
                    Enviar
                </button>
            </div>
        </div>
    );
};

export default Chatbot;
