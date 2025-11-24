import React, { useState } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Noticias from "./components/Noticias";
import Chatbot from "./components/Chatbot";
import "./App.css";

const App: React.FC = () => {
  const [chatbotOpen, setChatbotOpen] = useState(false);

  return (
    <div className="app">
      <Header />
      <main className="app__main">
        <Noticias />
      </main>
      <Footer />

      {/* Botón flotante para abrir el chatbot */}
      {!chatbotOpen && (
        <button
          className="chatbot-toggle"
          onClick={() => setChatbotOpen(true)}
          title="Abrir asistente IA"
        >
          💬
        </button>
      )}

      {/* Chatbot */}
      <Chatbot
        isOpen={chatbotOpen}
        onClose={() => setChatbotOpen(false)}
      />
    </div>
  );
};

export default App;
