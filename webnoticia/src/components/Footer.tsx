import React from "react";
import "./Footer.css";

const Footer: React.FC = () => {
    return (
        <footer className="footer">
            <p>© {new Date().getFullYear()} WebSoft Noticias - Soft & Robotics Lab</p>
        </footer>
    );
};

export default Footer;
