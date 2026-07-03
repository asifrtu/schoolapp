# ---------- BUILD ----------
FROM node:20-alpine AS builder

WORKDIR /app

COPY package*.

RUN npm install
RUN npx turbo run build --filter=web...
COPY . .

# ---------- SERVE ----------
FROM node:20-alpine

WORKDIR /app

COPY --from=builder /app .

EXPOSE 5173

CMD ["npm", "run", "dev", "--workspace=web"]