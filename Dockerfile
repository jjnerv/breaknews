FROM node:latest

WORKDIR /api

COPY . .

RUN rm -rf node_modules
RUN npm i

CMD ["node", "src/server.js"]

EXPOSE 5002
