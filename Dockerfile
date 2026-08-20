FROM  node:24.12.0-alpine
LABEL authors="gomi"

WORKDIR /app

COPY package*.json ./
COPY ./src ./src

RUN npm install

EXPOSE 8080

CMD ["npm", "start"]