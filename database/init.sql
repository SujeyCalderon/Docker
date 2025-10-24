CREATE DATABASE IF NOT EXISTS SujeyDB;
USE SujeyDB;

CREATE TABLE IF NOT EXISTS usuarios (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(100) NOT NULL,
  apellidos VARCHAR(150) NOT NULL,
  edad INT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Insertar datos de ejemplo
INSERT INTO usuarios (nombre, apellidos, edad) VALUES
    ('Sujey', 'Calderón Martínez', 22),
    ('María', 'González López', 28),
    ('Carlos', 'Ramírez Torres', 35),
    ('Ana', 'Hernández Cruz', 24);

SELECT 'Base de datos SujeyDB inicializada correctamente' AS status;