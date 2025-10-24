# frontend/Dockerfile
FROM node:18

LABEL maintainer="Sujey Calderón Martínez"
LABEL description="Frontend web para gestión de usuarios"
LABEL version="1.0"

WORKDIR /app

COPY package*.json ./

RUN npm install --production

COPY . .

EXPOSE 3000

CMD ["npm", "start"]
