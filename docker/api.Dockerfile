# ---------- BUILD ----------
FROM node:20-alpine AS builder

WORKDIR /app

COPY package*.

RUN npm install
RUN npx turbo run build --filter=api...
COPY . .

# ---------- RUN ----------
FROM node:20-alpine

WORKDIR /app

COPY --from=builder /app .

EXPOSE 5000

CMD ["node", "apps/api/dist/index.js"]