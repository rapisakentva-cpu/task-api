FROM node:24-alpine
WORKDIR /app
ENV NODE_ENV=production

COPY package*.json ./
RUN npm ci --omit=dev
COPY src ./src

# The pipeline puts the commit ID here so /health shows which version is live
ARG APP_VERSION=local
ENV APP_VERSION=$APP_VERSION

USER node
EXPOSE 3000
CMD ["node", "src/server.js"]
