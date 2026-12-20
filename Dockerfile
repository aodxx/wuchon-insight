FROM node:22-alpine
WORKDIR /app
COPY server.js package.json index.html styles.css app.js sync.js manus-routes.json ./
ENV PORT=3000
EXPOSE 3000
CMD ["node", "server.js"]
