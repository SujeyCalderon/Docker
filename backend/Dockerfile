FROM python:3.10-slim

LABEL maintainer="Sujey Calderón Martínez"
LABEL description="API Backend para gestión de usuarios con FastAPI"
LABEL version="1.0"

# Build args (se pasan desde docker compose build)
ARG HTTP_PROXY
ARG HTTPS_PROXY

# Propagar al entorno del contenedor para que pip use el proxy
ENV HTTP_PROXY=${HTTP_PROXY}
ENV HTTPS_PROXY=${HTTPS_PROXY}

# Aumentar timeout por defecto de pip (útil en redes lentas)
ENV PIP_DEFAULT_TIMEOUT=100
ENV PIP_DISABLE_PIP_VERSION_CHECK=1

WORKDIR /app

COPY requirements.txt .

# Instalar dependencias (intentar reintentar y respetar timeout)
RUN python -m pip install --upgrade pip setuptools wheel && \
    pip install --no-cache-dir -r requirements.txt

COPY . .

EXPOSE 8000

ENV DB_HOST=sujey-database
ENV DB_PORT=3306
ENV DB_USER=sujey_user
ENV DB_PASSWORD=Calder12345.
ENV DB_NAME=SujeyDB

CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]
