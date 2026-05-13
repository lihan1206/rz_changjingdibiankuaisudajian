FROM node:20-slim AS builder
WORKDIR /app
COPY package*.json ./
RUN npm config set registry https://registry.npmmirror.com
RUN npm install
COPY . .
RUN npm run build

FROM node:20-slim
WORKDIR /app
COPY --from=builder /app/package*.json ./
COPY --from=builder /app/dist ./dist
RUN npm config set registry https://registry.npmmirror.com
RUN npm install --production
EXPOSE 8000
CMD ["node", "dist/index.js"]
