FROM node:20-slim AS base
ENV PNPM_HOME="/pnpm"
ENV PATH="$PNPM_HOME:$PATH"
RUN corepack enable

FROM base AS build
WORKDIR /app
COPY pnpm-workspace.yaml pnpm-lock.yaml package.json ./
COPY frontend/package.json frontend/
RUN pnpm install --filter frontend... --frozen-lockfile

ARG VITE_BACKEND_API_URL
ARG VITE_BACKEND_PORT=3000
ARG VITE_BACKEND_TOKEN=""
ENV VITE_BACKEND_API_URL=$VITE_BACKEND_API_URL
ENV VITE_BACKEND_PORT=$VITE_BACKEND_PORT
ENV VITE_BACKEND_TOKEN=$VITE_BACKEND_TOKEN
COPY frontend frontend
RUN pnpm --filter frontend... build

FROM nginx:alpine AS runtime
COPY frontend/nginx/nginx.conf /etc/nginx/nginx.conf
COPY --from=build /app/frontend/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
