FROM node:20-slim AS base
ENV PNPM_HOME="/pnpm"
ENV PATH="$PNPM_HOME:$PATH"
RUN corepack enable

FROM base AS build
WORKDIR /app
COPY pnpm-workspace.yaml pnpm-lock.yaml package.json ./
COPY backend/package.json backend/
RUN pnpm install --filter backend... --frozen-lockfile

FROM base AS runtime
WORKDIR /app
ENV NODE_ENV=production
ENV BACKEND_PORT=3000
ENV DB_FILE_NAME=file:/app/data/local.db
COPY --from=build /pnpm /pnpm
COPY --from=build /app/node_modules /app/node_modules
COPY --from=build /app/backend/node_modules /app/backend/node_modules
COPY pnpm-workspace.yaml package.json ./
COPY backend backend
EXPOSE 3000
CMD ["sh", "-c", "pnpm --filter backend... db && pnpm --filter backend... start"]
