-- Crear tabla users (si no existe)
CREATE TABLE IF NOT EXISTS users (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    apellido VARCHAR(100) NOT NULL,
    fecha_nacimiento DATE NOT NULL,
    alias VARCHAR(50) UNIQUE NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL
);

-- Insertar usuarios de prueba (Ana y Luis)
INSERT INTO users (nombre, apellido, fecha_nacimiento, alias, email, password)
VALUES
('Ana', 'Lopez', '1995-05-10', 'ana', 'ana@test.com', '$2b$10$GYWPtL7ApzgjxvRtHhpuTOu0czARHDjWOk/5HYgVtvkIxpmu2xNCe'), -- pass: 1234
('Luis', 'Perez', '1992-08-20', 'luis', 'luis@test.com', '$2b$10$omJuZ81doQBcbfVRRU6r9.eWIFX4y6IZL/OiBu1/31ylApygBt9fW'); -- pass: 1234
