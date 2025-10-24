# Sistema de Gestión de Usuarios

## Descripción
Este proyecto es un **sistema de gestión de usuarios (CRUD)** que permite crear, leer, actualizar y eliminar información de usuarios de manera sencilla y eficiente.  
Está desarrollado con **FastAPI** en el backend, **Node.js/Express** en el frontend y **MySQL** como base de datos.  
El proyecto está dockerizado, lo que permite levantar rápidamente los contenedores de base de datos, backend y frontend.

---

## Tecnologías utilizadas
- **Backend:** Python 3.12, FastAPI, Pydantic  
- **Frontend:** Node.js 18, Express, Bootstrap 5  
- **Base de datos:** MySQL 8  
- **Contenedores:** Docker, Docker Compose  
- **Otros:** dotenv, Fetch API, modales y alertas temporales de Bootstrap

---

## Funcionalidades
- Crear usuarios con id, nombre, apellidos y edad  
- Listar todos los usuarios en una tabla dinámica  
- Actualizar información de usuarios existentes  
- Eliminar usuarios con confirmación  
- Mostrar el nombre completo del desarrollador mediante un botón  
- Diseño moderno y responsive con modales  
- Persistencia de datos en MySQL gracias a la integración con Docker

---

## Estructura del proyecto
```
backend/          # Código del backend con FastAPI
frontend/         # Código del frontend con Node.js/Express
docker-compose.yml
.env              # Variables de configuración
```

---

## Instalación y uso
1. Clonar el repositorio:  
   ```bash
   git clone <URL-del-repositorio>
   ```
2. Configurar las variables de entorno en el archivo `.env`  
3. Levantar los contenedores con Docker Compose:  
   ```bash
   docker-compose up --build
   ```
4. Acceder al frontend desde el navegador: `http://localhost:3000`  
5. El backend estará disponible en: `http://localhost:8000`

---

## Autor
- **Desarrollador:** Sujey Calderón Martínez
