CREATE DATABASE websoft_news CHARACTER SET utf8mb4;
USE websoft_news;

CREATE TABLE news (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  category VARCHAR(50),
  body TEXT NOT NULL,
  image_url VARCHAR(500),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO news (title, category, body, image_url) VALUES
('Gobierno reduce el Ministerio de Justicia', 'Política',
 'En el marco del cierre del Ministerio de Justicia, el Gobierno decidió reducir esta cartera de Estado a tres viceministerios...',
 'https://via.placeholder.com/800x400.png?text=Noticia+1'),
('Gobierno lanzará medidas económicas', 'Economía',
 'El Gobierno anunció un paquete de medidas económicas orientadas a la reactivación y la reorganización institucional...',
 'https://via.placeholder.com/800x400.png?text=Noticia+2');
