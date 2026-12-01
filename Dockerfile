FROM node:22.23.4-alpine AS builder

WORKDIR /app

RUN corepack enable

COPY package.json pnpm-lock.yaml ./

RUN pnpm install --frozen-lockfile

COPY . .

RUN pnpm build


FROM caddy:2-alpine

COPY --from=builder /app/dist /usr/share/caddy
